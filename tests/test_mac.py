"""Offline checks for the Mac launcher. No Finder, real .env or HTTP listener."""

import io
import os
import sys
import tempfile
import unittest
from contextlib import redirect_stderr, redirect_stdout
from datetime import UTC, datetime, timedelta
from ipaddress import IPv4Address, IPv4Interface
from pathlib import Path
from unittest.mock import Mock, patch

from cryptography import x509
from cryptography.hazmat.primitives import hashes

from deploy import campus, mac, pilot_tls


class TTY(io.StringIO):
    def isatty(self):
        return True


class MacTest(unittest.TestCase):
    def setUp(self):
        self.home = Path(self.enterContext(tempfile.TemporaryDirectory())).resolve()
        self.store = self.home / "Yuntu" / "Pilot"
        self.env = self.home / ".env"
        self.enterContext(patch.object(mac, "PILOT", self.store))
        self.enterContext(patch.object(mac, "ENV_FILE", self.env))
        self.enterContext(patch.dict(os.environ, {"OPENAI_API_KEY": "old-secret"}, clear=True))
        self.serve = self.enterContext(patch.object(campus, "serve"))
        self.run_cmd = self.enterContext(patch.object(mac, "_run"))
        self.password = self.enterContext(patch.object(mac.getpass, "getpass", return_value=""))

    def test_network_from_mac_default_interface_narrows_to_at_most_24(self):
        self.run_cmd.side_effect = [
            "   gateway: 10.23.0.1\n   interface: en7\n",
            "\tinet 10.23.16.42 netmask 0xffff0000 broadcast 10.23.255.255\n\tstatus: active",
        ]
        name, interface = mac.network()
        self.assertEqual(name, "en7")
        self.assertEqual(interface, IPv4Interface("10.23.16.42/16"))
        self.run_cmd.assert_called_with("/sbin/ifconfig", "en7")
        self.assertEqual(mac.scope(interface, []), "10.23.16.0/24")
        self.assertEqual(mac.scope(IPv4Interface("10.23.16.42/29"), []), "10.23.16.40/29")
        self.assertEqual(
            mac.scope(interface, ["10.23.16.41", "10.23.7.9", "10.23.16.41"]),
            "10.23.16.41/32,10.23.7.9/32",
        )
        for bad in ("10.23.16.42", "10.23.255.255", "10.23.0.0", "10.25.0.1", "0.0.0.0/0", "::1"):
            with self.assertRaises(campus.ConfigurationError):
                mac.scope(interface, [bad])

    def test_vpn_loopback_and_ambiguous_network_fail_closed(self):
        line = "inet 10.23.16.42 netmask 0xffffff00\n"
        for device, info in (
            ("utun2", line),
            ("en0", line * 2),
            ("en0", line + "status: inactive"),
            ("en0", "inet 127.0.0.1 netmask 0xff000000"),
            ("en0", "inet 169.254.3.4 netmask 0xffff0000"),
        ):
            self.run_cmd.side_effect = [f"interface: {device}\n", info]
            with self.assertRaises(campus.ConfigurationError):
                mac.network()

    def launch(self, *args, confirm="YES", interactive=True):
        # Exercise the actual campus.preflight loopback bind, TLS handshake,
        # configuration filtering and DB path. Never call the real server.
        loopback = ("en0", IPv4Interface("127.0.0.1/24"))
        out = TTY() if interactive else io.StringIO()
        qr = Mock()
        with (
            patch.object(mac, "IS_MAC", True),
            patch.object(sys, "stdin", TTY(confirm + "\n")),
            patch.object(mac, "network", return_value=loopback),
            patch.dict(sys.modules, {"qrcode": qr}),
            redirect_stderr(out),
            redirect_stdout(out),
        ):
            code = mac.main(list(args))
        output = out.getvalue()
        self.assertNotIn("secret", output)
        self.assertNotIn("server-key.pem", output)
        return code, output, qr.QRCode.return_value

    def test_no_tty_or_no_local_confirmation_never_starts(self):
        self.assertEqual(self.launch(interactive=False)[0], 1)
        with patch.dict(os.environ, {"SSH_CONNECTION": "remote"}):
            self.assertEqual(self.launch()[0], 1)
        self.assertEqual(self.launch(confirm="")[0], 0)
        self.assertFalse(self.store.exists())
        self.serve.assert_not_called()
        self.run_cmd.assert_not_called()
        self.password.assert_not_called()

    def test_real_preflight_and_qr_with_rotating_guest_code(self):
        code, output, qr = self.launch("--phone", "127.0.0.8")
        self.assertEqual(code, 0, output)
        url = "https://127.0.0.1:8443"
        access = os.environ["RBCC_CAMPUS_CODE"]
        self.assertGreaterEqual(len(access), 20)
        self.assertIn(access, output)
        self.assertLess(output.index("127.0.0.8/32"), output.index("YES"))
        self.assertEqual(os.environ["RBCC_CAMPUS_NETWORKS"], "127.0.0.8/32")
        self.assertEqual(os.environ["RBCC_DB"], str(self.store / "pilot.sqlite"))
        self.assertEqual(os.environ["RBCC_OFFLINE"], "1")
        self.assertNotIn("OPENAI_API_KEY", os.environ)
        self.assertFalse(self.env.exists())
        qr.add_data.assert_called_once_with(url)
        qr.print_ascii.assert_called_once_with(tty=True)
        options = self.serve.call_args.args[0]
        self.assertEqual(options["host"], "127.0.0.1")
        self.assertEqual(options["port"], 8443)
        public = self.store / "Share" / pilot_tls.ROOT_FILE
        self.run_cmd.assert_called_once_with("/usr/bin/open", "-R", str(public))
        self.assertEqual(list(public.parent.iterdir()), [public])
        ca = x509.load_der_x509_certificate(public.read_bytes())
        self.assertIn(ca.fingerprint(hashes.SHA256()).hex(":").upper(), output)
        self.assertIn(pilot_tls.ROOT_PREFIX, output)
        key = Path(options["ssl_keyfile"])
        self.assertNotEqual(key.parent, public.parent)
        old_key = key.read_bytes()
        self.assertEqual(self.launch()[0], 0)
        self.assertNotEqual(access, os.environ["RBCC_CAMPUS_CODE"])
        self.assertEqual(old_key, key.read_bytes())

    def test_only_model_settings_and_limits_are_loaded_without_interpolation(self):
        config = (
            "DEEPSEEK_API_KEY=demo-secret\nOPENAI_CHAT_MODEL=$" + "{HOME}\n"
            "RBCC_CHAT_DAILY_LIMIT=120\nRBCC_DB=wrong.sqlite\nRBCC_TLS_KEY=invalid\n"
            "RBCC_CAMPUS_CODE=fixed-secret\nRBCC_STAFF_KEY=staff-secret\n"
            "AMAP_WEB_SERVICE_KEY=map-secret\nRBCC_LLM_URL=https://example.invalid\n"
        )
        self.env.write_text(config, encoding="utf-8")
        self.assertEqual(self.launch()[0], 0)
        self.password.assert_not_called()
        self.assertEqual(os.environ["DEEPSEEK_API_KEY"], "demo-secret")
        self.assertEqual(os.environ["OPENAI_CHAT_MODEL"], "$" + "{HOME}")
        self.assertEqual(os.environ["RBCC_CHAT_DAILY_LIMIT"], "120")
        self.assertEqual(os.environ["RBCC_OFFLINE"], "0")
        for name in ("RBCC_STAFF_KEY", "AMAP_WEB_SERVICE_KEY", "RBCC_LLM_URL", "OPENAI_API_KEY"):
            self.assertNotIn(name, os.environ)
        self.assertEqual(self.env.read_text(encoding="utf-8"), config)

    def test_hidden_prompt_and_explicit_offline(self):
        self.password.return_value = "temporary-secret"
        self.assertEqual(self.launch()[0], 0)
        self.assertEqual(os.environ["OPENAI_API_KEY"], "temporary-secret")
        self.assertFalse(self.env.exists())
        self.env.write_text("RBCC_OFFLINE=1\nOPENAI_API_KEY=unused-secret\n")
        self.assertEqual(self.launch()[0], 0)
        self.password.assert_called_once()
        self.assertNotIn("OPENAI_API_KEY", os.environ)

    def test_ip_change_and_expiry_require_a_fresh_issuer(self):
        ip = IPv4Address("10.1.2.3")
        with redirect_stdout(io.StringIO()):
            paths = mac.certificates(ip)
            original = paths[2].read_bytes()
            self.assertFalse(mac._valid(paths, ip, datetime.now(UTC) + timedelta(days=7)))
            other = IPv4Address("10.1.2.4")
            new = mac.certificates(other)
            self.assertTrue(mac._valid(new, other, datetime.now(UTC)))
        self.assertNotEqual(original, new[2].read_bytes())

    def test_symlink_and_insecure_permissions_do_not_reveal_files(self):
        self.store.mkdir(parents=True, mode=0o700)
        (self.store / "Share").symlink_to(self.home, target_is_directory=True)
        self.assertEqual(self.launch()[0], 1)
        (self.store / "Share").unlink()
        self.store.chmod(0o755)
        self.assertEqual(self.launch()[0], 1)
        self.run_cmd.assert_not_called()
        self.serve.assert_not_called()
