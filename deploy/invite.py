"""Write the Mac-only handout. The only runtime data in it is the HTTPS origin."""

import html
import os
import re
import secrets
import stat
from contextlib import ExitStack
from ipaddress import IPv4Address, IPv6Address
from pathlib import Path
from string import Template


def _check_origin(origin: str) -> None:
    # A launch URL must never carry login data, a path, a fragment or a query.
    match = re.fullmatch(
        r"https://([a-zA-Z0-9.-]{1,253}|\[[a-fA-F0-9.:]{2,45}\])(?::([1-9][0-9]{0,4}))?",
        origin,
    )
    message = "请使用不含路径和口令的 HTTPS 地址。"
    if not match or int(match[2] or 443) > 65535:
        raise ValueError(message)
    host = match[1]
    try:
        if host.startswith("["):
            IPv6Address(host[1:-1])
        elif re.fullmatch(r"[0-9.]+", host):
            IPv4Address(host)
        elif host.rsplit(".", 1)[-1].isdigit() or not all(
            re.fullmatch(r"[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?", label)
            for label in host.split(".")
        ):
            raise ValueError
    except ValueError:
        raise ValueError(message) from None


def _qr_svg(origin: str) -> str:
    try:
        import qrcode
        from qrcode.image.svg import SvgPathFillImage
    except ImportError:
        raise RuntimeError("请先安装云途 Mac 版二维码组件。") from None
    image = qrcode.make(origin, image_factory=SvgPathFillImage, border=4)
    return image.to_string(encoding="unicode")


def _page(origin: str, self_test: bool) -> str:
    if self_test:
        heading = "先设置自己的测试手机"
        steps = [
            ("传送证书", "在 Finder 中将 Yuntu-Pilot-CA.cer 隔空投送到自己的 iPhone。安卓手机可用数据线。"),
            (
                "核验后安装并信任",
                (
                    "与 Mac 终端核对名称和 SHA-256 指纹，一致后再安装。"
                    "iPhone 还需在「设置 → 通用 → 关于本机 → 证书信任设置」中开启信任。"
                ),
            ),
            ("手机扫码打开云途", "请向 Mac 主人单独索取本次访客口令。"),
            ("测试后移除证书", "iPhone 在「通用 → VPN 与设备管理」移除描述文件。安卓在安全设置中删除用户证书。"),
        ]
    else:
        heading = "用手机扫码打开云途"
        steps = [
            ("打开手机相机", "直接扫描二维码，在浏览器中打开云途。"),
            ("核对访问地址", "请确认网址与二维码下方一致。若出现证书警告，请停止访问。"),
            ("输入访客口令", "请向 Mac 主人单独索取本次口令。"),
        ]
    source = Path(__file__).with_name("invite.html")
    fd = os.open(source, os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK)
    with os.fdopen(fd, encoding="utf-8") as file:
        if not stat.S_ISREG(os.fstat(fd).st_mode):
            raise PermissionError("扫码页模板应为普通文件。")
        template = Template(file.read())
    return template.substitute(
        mode="self" if self_test else "campus",
        badge="本人自测" if self_test else "校园试用",
        heading=heading,
        note="仅限自己的测试手机。请勿转发证书，切勿让同学安装。" if self_test
        else "出发前，先规划从广州市区到白云机场 T2 登机口的行程。",
        steps="\n".join(
            f"<li><strong>{title}</strong><p>{body}</p></li>" for title, body in steps
        ),
        qr=_qr_svg(origin),
        origin=html.escape(origin, quote=True),
    )


def write_invite(path: Path, origin: str, *, self_test: bool) -> None:
    """Publish a fresh, owner-only local HTML page in an existing private directory."""
    _check_origin(origin)
    if path.suffix.lower() != ".html" or ".." in path.parts:
        raise ValueError("请将本机扫码页保存为 HTML 文件。")
    # Pin the directory through the entire write and rename. No component
    # may redirect the file into an unrelated folder through a symlink.
    flags = os.O_RDONLY | os.O_DIRECTORY | os.O_NOFOLLOW
    with ExitStack() as stack:
        directory = os.open(path.anchor or ".", flags)
        stack.callback(os.close, directory)
        for part in path.parent.parts[1 if path.anchor else 0:]:
            directory = os.open(part, flags, dir_fd=directory)
            stack.callback(os.close, directory)
        info = os.fstat(directory)
        if info.st_uid != os.geteuid() or info.st_mode & 0o022:
            raise PermissionError("请使用当前用户独占写权限的扫码页目录。")
        try:
            info = os.stat(path.name, dir_fd=directory, follow_symlinks=False)
        except FileNotFoundError:
            pass
        else:
            if not stat.S_ISREG(info.st_mode) or info.st_nlink != 1 or info.st_uid != os.geteuid():
                raise PermissionError("扫码页只能替换当前用户拥有的普通文件。")
        page = _page(origin, self_test)
        temp = f".yuntu-{secrets.token_hex(16)}.tmp"
        fd = os.open(temp, os.O_WRONLY | os.O_CREAT | os.O_EXCL | os.O_NOFOLLOW, 0o600, dir_fd=directory)
        try:
            with os.fdopen(fd, "w", encoding="utf-8") as output:
                os.fchmod(fd, 0o600)
                output.write(page)
            os.replace(temp, path.name, src_dir_fd=directory, dst_dir_fd=directory)
        except BaseException:
            os.unlink(temp, dir_fd=directory)
            raise
