"""在本机启动云途校园试用。每次启动前都要在 Mac 终端核对访问范围。"""

import argparse
import getpass
import os
import re
import secrets
import stat
import subprocess
import sys
import tempfile
import warnings
from datetime import UTC, datetime, timedelta
from ipaddress import IPv4Address, IPv4Interface, IPv4Network
from pathlib import Path

from cryptography import x509
from cryptography.exceptions import InvalidSignature, UnsupportedAlgorithm
from cryptography.hazmat.primitives import hashes
from dotenv import dotenv_values

from . import campus, pilot_tls
from .campus import ConfigurationError

PILOT = Path.home() / "Library" / "Application Support" / "Yuntu" / "Pilot"
ENV_FILE = campus.ROOT / ".env"
IS_MAC = sys.platform == "darwin"
PORT = 8443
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
        or host.is_loopback
        or host.is_link_local
        or host.is_multicast
        or host.is_reserved
    ):
        raise ConfigurationError("校网地址或掩码不可用，请重新连接。")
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


def model_settings() -> dict[str, str]:
    values = {}
    if ENV_FILE.is_symlink():
        raise ConfigurationError("请使用项目目录中的普通 .env 文件。")
    if ENV_FILE.is_file():
        config = dotenv_values(ENV_FILE, interpolate=False, encoding="utf-8-sig")
        values = {
            k: v.strip() for k, v in config.items() if k in MODEL_SETTINGS and v and v.strip()
        }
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
    if PILOT.parent.is_symlink():
        raise ConfigurationError("云途试用数据目录不能是链接。")
    _private(PILOT, directory=True)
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
    except ImportError:
        print("未安装二维码组件，请手动输入网址。")
        return
    qr = qrcode.QRCode()
    qr.add_data(url)
    qr.print_ascii(tty=True)


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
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
        device, interface = network()
        address = interface.ip
        clients = scope(interface, args.phone)
        origin = f"https://{address}:{PORT}"
        print(f"云途校园试用  {device}  {interface}\n监听地址  {origin}\n允许访问  {clients}")
        print("仅在获准的校园网使用。联网功能可能消耗本机模型额度。")
        if input("核对地址与范围，输入 YES 启动，直接回车取消  ").strip() != "YES":
            print("已取消，未启动服务。")
            return 0
        settings = model_settings()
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
        show_certificate(public)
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
