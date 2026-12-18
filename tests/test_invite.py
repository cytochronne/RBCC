"""The local Mac handout must contain only the public origin and static guidance."""

import os
import stat
import sys
import tempfile
import unittest
from importlib.util import find_spec
from pathlib import Path
from unittest.mock import patch

from deploy import invite


class InviteTest(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.folder = Path(temp.name).resolve()
        self.path = self.folder / "Yuntu-Install.html"
        self.origin = "https://yuntu.example.edu:8443"

    def test_standalone_instructions_and_owner_only_replacement(self):
        with (
            patch.object(invite, "_qr_svg", return_value="<svg></svg>"),
            patch.dict(os.environ, {"RBCC_CAMPUS_CODE": "private-value", "OPENAI_API_KEY": "private-value"}),
        ):
            invite.write_invite(self.path, self.origin, self_test=False)
            first = self.path.stat()
            campus = self.path.read_text(encoding="utf-8")
            self.path.chmod(0o644)
            address = "https://192.168.1.36:8443"
            invite.write_invite(self.path, address, self_test=True)
            personal = self.path.read_text(encoding="utf-8")
        self.assertNotEqual(first.st_ino, self.path.stat().st_ino)
        self.assertEqual(stat.S_IMODE(first.st_mode), 0o600)
        self.assertEqual(stat.S_IMODE(self.path.stat().st_mode), 0o600)
        for page, origin in [(campus, self.origin), (personal, address)]:
            self.assertEqual(page.count(origin), 1)
            for phrase in [
                "Yuntu 云途", "同一校园网", "Mac 主人", "访客口令",
                "iPhone", "Safari", "添加到主屏幕", "安卓", "Chrome", "安装云途",
                "default-src 'none'",
            ]:
                self.assertIn(phrase, page)
            self.assertNotRegex(page, r"(?i)private-value|<script|<iframe|<form|\b(?:src|href)=|BEGIN CERTIFICATE")
        self.assertIn("直接扫描", campus)
        self.assertIn("停止访问", campus)
        self.assertNotRegex(campus, r"\.cer|隔空投送|证书信任|描述文件")
        self.assertNotIn(self.origin, personal)
        for phrase in [
            "自己的测试手机", "切勿让同学安装", "Finder", "Yuntu-Pilot-CA.cer",
            "隔空投送", "SHA-256", "证书信任设置", "测试后移除证书",
        ]:
            self.assertIn(phrase, personal)
        self.assertLess(personal.index("证书信任设置"), personal.index("手机扫码"))

    @unittest.skipUnless(find_spec("qrcode"), "Mac-only dependency in deploy/requirements-mac.txt")
    def test_real_qr_is_just_the_origin_without_pillow(self):
        with patch.dict(sys.modules, {"PIL": None}):
            import qrcode
            from qrcode.image.svg import SvgPathFillImage

            for address, self_test in [(self.origin, False), ("https://10.0.0.1:8443", True)]:
                with patch.object(qrcode, "make", wraps=qrcode.make) as make:
                    invite.write_invite(self.path, address, self_test=self_test)
                make.assert_called_once_with(address, image_factory=SvgPathFillImage, border=4)
                expected = qrcode.make(address, image_factory=SvgPathFillImage, border=4)
                self.assertIn(expected.to_string(encoding="unicode"), self.path.read_text(encoding="utf-8"))

    def test_no_login_data_paths_or_markup_in_address(self):
        for address in [
            "http://example.edu", "https://user:private@example.edu",
            self.origin + "/private", self.origin + "?code=private", self.origin + "#private",
            self.origin + '\n"><img src="private">', "https://example.edu\\private",
            "https://bad..host", "https://-host", "https://example.edu:0",
            "https://example.edu:65536", "https://999.0.0.1", "https://[a:b]",
        ]:
            with self.subTest(address=address), self.assertRaises(ValueError) as caught:
                invite.write_invite(self.path, address, self_test=False)
            self.assertNotIn("private", str(caught.exception))
        self.assertEqual(list(self.folder.iterdir()), [])

    def test_reject_links_even_in_an_ancestor_and_nonordinary_targets(self):
        original = self.folder / "private"
        original.write_text("unchanged", encoding="utf-8")
        alias = self.folder / "alias"
        alias.symlink_to(self.folder, target_is_directory=True)
        linked = self.folder / "linked.html"
        linked.symlink_to(original)
        hardlink = self.folder / "hardlink.html"
        hardlink.hardlink_to(original)
        directory = self.folder / "folder.html"
        directory.mkdir()
        shared = self.folder / "shared"
        shared.mkdir()
        shared.chmod(0o777)
        for path in [alias / self.path.name, linked, hardlink, directory, shared / self.path.name]:
            with self.subTest(path=path), self.assertRaises(OSError):
                invite.write_invite(path, self.origin, self_test=False)
        self.assertFalse(self.path.exists())
        self.assertTrue(linked.is_symlink())
        self.assertEqual(original.read_text(encoding="utf-8"), "unchanged")
        for path in [original, self.folder / ".." / "unsafe.html"]:
            with self.assertRaises(ValueError):
                invite.write_invite(path, self.origin, self_test=False)

    def test_missing_component_or_failed_publish_keeps_previous_file(self):
        self.path.write_text("previous", encoding="utf-8")
        with patch.dict(sys.modules, {"qrcode": None}), self.assertRaises(RuntimeError):
            invite.write_invite(self.path, self.origin, self_test=True)
        with (
            patch.object(invite, "_qr_svg", return_value="<svg></svg>"),
            patch.object(invite.os, "replace", side_effect=OSError),
            self.assertRaises(OSError),
        ):
            invite.write_invite(self.path, self.origin, self_test=True)
        self.assertEqual(self.path.read_text(encoding="utf-8"), "previous")
        self.assertEqual(list(self.folder.iterdir()), [self.path])
