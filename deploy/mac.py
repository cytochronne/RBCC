"""在本机启动云途校园试用。每次启动前都要在 Mac 终端核对访问范围。"""

import argparse
import getpass
import os
import re
import secrets
import socket
import stat
import subprocess
import sys
import tempfile
import warnings
from datetime import UTC, datetime, timedelta
from ipaddress import IPv4Address, IPv4Interface, IPv4Network
from itertools import pairwise
from pathlib import Path

from cryptography import x509
from cryptography.exceptions import InvalidSignature, UnsupportedAlgorithm
from cryptography.hazmat.primitives import hashes, serialization
from dotenv import dotenv_values

from . import campus, pilot_tls
from .campus import ConfigurationError

PILOT = Path.home() / "Library" / "Application Support" / "Yuntu" / "Pilot"
ENV_FILE = campus.ROOT / ".env"
IS_MAC = sys.platform == "darwin"
PORT = 8443
PRIVATE = tuple(IPv4Network(cidr) for cidr in ("10.0.0.0/8", "172.16.0.0/12", "192.168.0.0/16"))
MODEL_SETTINGS = campus.LIMITS | {
    "OPENAI_API_KEY",
    "OPENAI_CHAT_MODEL",
    "OPENAI_VISION_MODEL",
    "DEEPSEEK_API_KEY",
    "DEEPSEEK_MODEL",
    "RBCC_AGENT_ENABLED",
    "RBCC_OFFLINE",
}


def _run(*args):
    # Never pass provider credentials or the access code on to Finder.
    return subprocess.run(
        args,
        capture_output=True,
        check=True,
        text=True,
        timeout=5,
        env={"HOME": str(Path.home()), "PATH": "/usr/bin:/bin:/usr/sbin:/sbin", "LC_ALL": "C"},
    ).stdout


def network() -> tuple[str, IPv4Interface]:
    route = _run("/sbin/route", "-n", "get", "default")
    match = re.search(r"(?m)^\s*interface:\s*(en\d+)\s*$", route)
    if not match:
        raise ConfigurationError("未找到默认的有线或 Wi-Fi 接口。请连接校网并断开 VPN。")
    device = match[1]
    info = _run("/sbin/ifconfig", device)
    entries = re.findall(r"(?m)^\s*inet\s+([\d.]+)\s+netmask\s+(\S+)", info)
    if "status: inactive" in info or len(entries) != 1:
        raise ConfigurationError("需要一个已连接且只有一个 IPv4 地址的校网接口。")
    ip, mask = entries[0]
    mask = IPv4Address(int(mask, 16) if mask.startswith("0x") else mask)
    interface = IPv4Interface(f"{ip}/{mask}")
    subnet, host = interface.network, interface.ip
    if (
        subnet.netmask != mask
        or not 0 < subnet.prefixlen < 31
        or host in (subnet.network_address, subnet.broadcast_address)
    ):
        raise ConfigurationError("校网地址或掩码不可用，请重新连接。")
    if not any(subnet.subnet_of(block) for block in PRIVATE):
        raise ConfigurationError("仅支持 10.x、172.16–31.x 或 192.168.x 的校内私有网络。")
    return device, interface


def scope(interface: IPv4Interface, phones: list[str]) -> str:
    subnet = interface.network
    if not phones:
        return str(IPv4Network((interface.ip, max(24, subnet.prefixlen)), strict=False))
    result = []
    for phone in dict.fromkeys(phones):
        try:
            ip = IPv4Address(phone)
        except ValueError:
            raise ConfigurationError("--phone 只接受单个手机 IPv4 地址，可重复指定。") from None
        if ip not in subnet or ip in (
            interface.ip,
            subnet.network_address,
            subnet.broadcast_address,
        ):
            raise ConfigurationError("手机 IP 不在本机校网内或不可用。请先连接同一校网。")
        result.append(f"{ip}/32")
    return ",".join(result)


def _owner_only(info):
    return (
        stat.S_ISREG(info.st_mode)
        and info.st_nlink == 1
        and info.st_uid == os.geteuid()
        and info.st_mode & 0o400
        and not info.st_mode & 0o077
    )


def _model_file():
    # Check and read the very same descriptor. Never follow a substituted link.
    message = "请使用当前用户拥有的普通 .env 文件，并在项目目录执行 chmod 600 .env。"
    try:
        descriptor = os.open(ENV_FILE, os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK)
        with os.fdopen(descriptor, encoding="utf-8-sig") as stream:
            if not _owner_only(os.fstat(stream.fileno())):
                raise ConfigurationError(message)
            config = dotenv_values(stream=stream, interpolate=False)
    except FileNotFoundError:
        return {}
    except OSError:
        raise ConfigurationError(message) from None
    return {k: v.strip() for k, v in config.items() if k in MODEL_SETTINGS and v and v.strip()}


def model_settings() -> dict[str, str]:
    values = _model_file()
    values.setdefault("RBCC_OFFLINE", "0")
    if values["RBCC_OFFLINE"] == "0" and not (
        values.get("OPENAI_API_KEY") or values.get("DEEPSEEK_API_KEY")
    ):
        with warnings.catch_warnings():
            warnings.simplefilter("error", getpass.GetPassWarning)
            key = getpass.getpass("本次 OpenAI API Key（隐藏输入，直接回车使用离线功能） ").strip()
        if key:
            values["OPENAI_API_KEY"] = key
        else:
            values["RBCC_OFFLINE"] = "1"
    if values["RBCC_OFFLINE"] == "1":
        values.pop("OPENAI_API_KEY", None)
        values.pop("DEEPSEEK_API_KEY", None)
        print("离线模式。可使用本地行程问答，图片识别与在线模型已关闭。")
    return values


def show_limits():
    # Only import the backend after campus.preflight has disabled auto-loading .env.
    from backend import deepseek, usage, vision

    chat = deepseek.config()
    if chat:
        provider = "DeepSeek" if chat[0] == deepseek.ENDPOINT else "OpenAI"
        limit = os.getenv("RBCC_CHAT_DAILY_LIMIT", str(usage.DEFAULTS["chat"][0]))
        print(f"在线问答  {provider}  全站每天最多调用 {limit} 次")
    if vision.api_key():
        limit = os.getenv("RBCC_TICKET_DAILY_LIMIT", str(usage.DEFAULTS["ticket"][0]))
        print(f"机票识别  OpenAI  全站每天最多调用 {limit} 次")


def _private(path: Path, *, directory=False):
    if directory:
        path.mkdir(parents=True, mode=0o700, exist_ok=True)
    try:
        info = path.lstat()
    except FileNotFoundError:
        return
    kind = (
        stat.S_ISDIR(info.st_mode)
        if directory
        else stat.S_ISREG(info.st_mode) and info.st_nlink == 1
    )
    if not kind or info.st_uid != os.geteuid() or info.st_mode & 0o077:
        raise ConfigurationError("试用目录或凭证权限不安全，请检查 Yuntu/Pilot 的文件和权限。")


def _prepare_store():
    if PILOT.parent.is_symlink():
        raise ConfigurationError("云途试用数据目录不能是链接。")
    _private(PILOT, directory=True)


def _domain(args) -> str | None:
    if args.domain is None and args.cert is None and args.key is None:
        return None
    if not (args.domain and args.cert and args.key):
        raise ConfigurationError("域名分享须同时指定 --domain、--cert 和 --key。")
    host = args.domain.lower()
    labels = host.split(".")
    if (
        len(host) > 253
        or len(labels) < 2
        or labels[-1].isdigit()
        or not all(re.fullmatch(r"[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?", s) for s in labels)
    ):
        raise ConfigurationError("--domain 只填完整域名，如 yuntu.example.edu，无需协议、端口或路径。")
    return host


def _check_dns(host, address):
    try:
        answers = socket.getaddrinfo(host, PORT, type=socket.SOCK_STREAM)
    except OSError:
        raise ConfigurationError("校网 DNS 无法解析该域名，请核对校方提供的域名和网络。") from None
    if {item[4][0] for item in answers} != {str(address)}:
        raise ConfigurationError("域名必须只指向上方 Mac 校网 IPv4 地址，请核对校网 DNS 记录。")


def _trusted_pair(cert_path, key_path):
    base = Path(os.environ.get("YUNTU_LAUNCH_DIR", "."))
    try:
        cert = (base / Path(cert_path).expanduser()).resolve(strict=True)
        key = base / Path(key_path).expanduser()
        if not _owner_only(key.lstat()):
            raise ConfigurationError("私钥需为当前用户独占的普通文件，请核对归属并设置权限 600。")
        key = key.resolve(strict=True)
        if not cert.is_file() or cert.samefile(key):
            raise ConfigurationError("请分别提供 PEM 证书链和匹配的私钥文件。")
    except OSError:
        raise ConfigurationError("无法访问指定的证书链或私钥，请检查路径和文件权限。") from None
    if any(p.is_relative_to(PILOT) or p.is_relative_to(campus.ROOT / "frontend") for p in (cert, key)):
        raise ConfigurationError("请将现有证书链和私钥放在网站资源和 Yuntu/Pilot 目录之外。")
    return cert, key


def _verify_trust(host: str, cert: Path):
    # Only public certificates reach Apple's local verification tool. Do
    # not pass -r: a root bundled with the server must not grant itself trust.
    try:
        content = cert.read_bytes()
        if b"PRIVATE KEY-----" in content:
            raise ConfigurationError("证书链文件不得包含私钥。")
        chain = x509.load_pem_x509_certificates(content)
        if not chain or chain[0].issuer == chain[0].subject:
            raise ConfigurationError("域名模式需要受信任机构签发的服务器证书，不能使用自签证书。")
        for leaf, issuer in pairwise(chain):
            leaf.verify_directly_issued_by(issuer)
        command = ["/usr/bin/security", "verify-cert", "-L", "-R", "offline", "-p", "ssl", "-n", host]
        with tempfile.TemporaryDirectory() as directory:
            for i, item in enumerate(chain):
                public = Path(directory) / f"{i}.der"
                public.write_bytes(item.public_bytes(serialization.Encoding.DER))
                command.extend(["-c", str(public)])
            _run(*command)
    except (OSError, ValueError, TypeError, InvalidSignature, UnsupportedAlgorithm, subprocess.SubprocessError):
        raise ConfigurationError(
            "Mac 未能验证域名与证书信任链。请使用受信任的完整 PEM 证书链，服务器证书在前。"
        ) from None


def _valid(paths, address, now):
    cert, key, root = paths
    try:
        leaf = x509.load_pem_x509_certificate(cert.read_bytes())
        ca = x509.load_der_x509_certificate(root.read_bytes())
        ca.verify_directly_issued_by(ca)
        leaf.verify_directly_issued_by(ca)
        for item in (ca, leaf):
            start, end = item.not_valid_before_utc, item.not_valid_after_utc
            if not start <= now < end or end - start > timedelta(days=7):
                return False
        label = ca.subject.get_attributes_for_oid(x509.NameOID.COMMON_NAME)[0].value
        if not re.fullmatch(re.escape(pilot_tls.ROOT_PREFIX) + r"[0-9A-F]{8}", label):
            return False
        if ca.extensions.get_extension_for_class(
            x509.BasicConstraints
        ).value != x509.BasicConstraints(True, 0):
            return False
        if ca.extensions.get_extension_for_class(x509.NameConstraints).value.permitted_subtrees != [
            x509.IPAddress(IPv4Network((address, 32)))
        ]:
            return False
        if list(leaf.extensions.get_extension_for_class(x509.SubjectAlternativeName).value) != [
            x509.IPAddress(address)
        ]:
            return False
        campus.check_tls(str(address), str(cert), str(key))
        return True
    except (
        OSError,
        ValueError,
        IndexError,
        InvalidSignature,
        UnsupportedAlgorithm,
        x509.ExtensionNotFound,
    ):
        return False


def certificates(address: IPv4Address) -> tuple[Path, Path, Path]:
    private = PILOT / "TLS"
    share = PILOT / "Share"
    _prepare_store()
    _private(private, directory=True)
    _private(share, directory=True)
    paths = (
        private / pilot_tls.CERT_FILE,
        private / pilot_tls.KEY_FILE,
        private / pilot_tls.ROOT_FILE,
    )
    public = share / pilot_tls.ROOT_FILE
    for path in (*paths, public):
        _private(path)
    if not _valid(paths, address, datetime.now(UTC)):
        with tempfile.TemporaryDirectory(dir=private) as staging:
            issued = pilot_tls.issue(Path(staging), address)
            for src, dest in zip(issued, paths, strict=True):
                src.replace(dest)
        print("已生成新证书。若手机信任过旧的云途根证书，请先移除旧证书。")
    cert, key, root = paths
    # Only the DER public certificate ever enters the folder revealed in Finder.
    with tempfile.TemporaryDirectory(dir=share) as staging:
        export = Path(staging) / public.name
        export.write_bytes(root.read_bytes())
        export.replace(public)
    return cert, key, public


def show_certificate(public: Path):
    ca = x509.load_der_x509_certificate(public.read_bytes())
    name = ca.subject.get_attributes_for_oid(x509.NameOID.COMMON_NAME)[0].value
    print(f"\n只向自己的测试手机传送 {public.name}，不要共享其他文件。")
    print(f"证书名称  {name}")
    print("SHA-256  " + ca.fingerprint(hashes.SHA256()).hex(":").upper())
    print("用隔空投送或数据线传送，核对名称和指纹后再手动安装。证书最多有效 7 天。")
    print("iPhone 需在设置 → 通用 → 关于本机 → 证书信任设置中开启信任。")
    print(
        "结束后删除此证书。iPhone 在通用 → VPN 与设备管理中移除描述文件，安卓在安全设置中移除用户证书。"
    )
    try:
        _run("/usr/bin/open", "-R", str(public))
    except (OSError, subprocess.SubprocessError):
        print(f"请在 Finder 中手动定位 {public}")


def show_url(url: str):
    print(f"\n手机访问  {url}")
    try:
        import qrcode

        qr = qrcode.QRCode()
        qr.add_data(url)
        qr.print_ascii(tty=True)
    except (ImportError, AttributeError, ValueError, OSError, RuntimeError):
        print("二维码组件不可用，请手动输入网址。")


def show_invite(origin: str, *, self_test: bool):
    try:
        from .invite import write_invite

        path = PILOT / "Yuntu-Install.html"
        _private(path)
        write_invite(path, origin, self_test=self_test)
        _run("/usr/bin/open", str(path))
    except (ImportError, ConfigurationError, OSError, RuntimeError, ValueError, subprocess.SubprocessError):
        # The installation guide is optional. Terminal access remains usable.
        print("未能自动显示本机安装指引，请使用下方网址或二维码。")


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__, allow_abbrev=False)
    parser.add_argument("--domain", help="已解析到本机的校内分享域名，如 yuntu.example.edu")
    parser.add_argument("--cert", metavar="PATH", help="对应的完整 PEM 证书链文件")
    parser.add_argument("--key", metavar="PATH", help="对应的私钥文件，仅本人可读")
    parser.add_argument(
        "--phone", action="append", default=[], metavar="IP", help="只允许指定手机，可重复"
    )
    args = parser.parse_args(argv)
    if (
        not IS_MAC
        or not all(s.isatty() for s in (sys.stdin, sys.stdout, sys.stderr))
        or any(os.getenv(name) for name in ("SSH_CONNECTION", "SSH_CLIENT", "SSH_TTY"))
    ):
        print("请从 Mac 本机终端启动，勿通过 SSH、管道或重定向运行。", file=sys.stderr)
        return 1
    previous = os.umask(0o077)
    try:
        domain = _domain(args)
        device, interface = network()
        address = interface.ip
        clients = scope(interface, args.phone)
        origin = f"https://{domain or address}:{PORT}"
        mode = "域名分享" if domain else "本机自测"
        print(f"云途校园试用 · {mode}  {device}  {interface}\n访问地址  {origin}\n允许访问  {clients}")
        print("仅在获准的校园网使用。联网功能可能消耗本机模型额度。")
        if input("核对地址与范围，输入 YES 启动，直接回车取消  ").strip() != "YES":
            print("已取消，未启动服务。")
            return 0
        if domain:
            _check_dns(domain, address)
            cert, key = _trusted_pair(args.cert, args.key)
            _verify_trust(domain, cert)
        settings = model_settings()
        if domain:
            _prepare_store()
            public = None
        else:
            cert, key, public = certificates(address)
        db = PILOT / "pilot.sqlite"
        _private(db)
        code = "yt_" + secrets.token_urlsafe(18)
        options = campus.preflight(
            {
                **settings,
                "RBCC_CAMPUS_ORIGIN": origin,
                "RBCC_CAMPUS_NETWORKS": clients,
                "RBCC_CAMPUS_BIND": str(address),
                "RBCC_CAMPUS_CODE": code,
                "RBCC_DB": str(db),
                "RBCC_TLS_CERT": str(cert),
                "RBCC_TLS_KEY": str(key),
            }
        )
        show_limits()
        show_invite(origin, self_test=not domain)
        if public:
            show_certificate(public)
        else:
            print("手机需连接同一校网并已信任签发机构。若浏览器出现证书警告，请停止访问并核对 DNS 和证书。")
        show_url(origin)
        print(f"本次访客口令  {code}\n请单独告知试用者，按 Control + C 停止服务。", flush=True)
        campus.serve(options)
    except (EOFError, KeyboardInterrupt):
        print("\n试用已停止。")
    except ConfigurationError as exc:
        print(exc, file=sys.stderr)
        return 1
    except (OSError, ValueError, RuntimeError, subprocess.SubprocessError, getpass.GetPassWarning):
        print("未能启动，请检查 Mac 校网连接、文件权限及 8443 端口。", file=sys.stderr)
        return 1
    finally:
        os.umask(previous)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
