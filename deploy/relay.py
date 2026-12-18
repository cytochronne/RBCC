"""An explicitly requested Quick Tunnel for one temporary Mac demo.

The child process gets a loopback origin and no provider credentials. It forwards
web traffic, including the invite URL, for the duration of this demo.
"""

import hashlib
import platform
import re
import secrets
import shutil
import socket
import subprocess
import tarfile
import tempfile
import threading
import time
from contextlib import contextmanager
from pathlib import Path

import uvicorn

from . import campus
from .campus import ConfigurationError

LOOPBACK = "127.0.0.1"
VERSION = "2026.12.2"
# SHA256 of the unpacked Mach-O files published in the Cloudflare release notes.
CHECKSUM = {
    "arm64": "fc141a98e7ea45a691b9c5b72fde614b1e5f17bf4ae3e499084a8da6d6595082",
    "amd64": "9baf2bba0c2d8e7cf4e78e7a452cd69a045d4c02d4b46e2267d2bb8e5230bbe7",
}
URL = re.compile(r"https://[a-z0-9][a-z0-9-]{0,61}[a-z0-9]\.trycloudflare\.com(?=\s|[|\"/]|$)")
CONNECT_ERROR = "未连上 Cloudflare。可让 Mac 换个网络，再双击 Yuntu-Share.command。"


def _environment(home):
    # Keep shell model keys, tunnel tokens and user configuration out of child processes.
    return {"HOME": str(home), "PATH": "/usr/bin:/bin:/usr/sbin:/sbin", "LC_ALL": "C"}


def _verify(path, arch):
    with path.open("rb") as stream:
        return hashlib.file_digest(stream, "sha256").hexdigest() == CHECKSUM[arch]


def connector(folder: Path) -> Path:
    existing = shutil.which("cloudflared", path="/opt/homebrew/bin:/usr/local/bin")
    if existing:
        return Path(existing)
    arch = {"arm64": "arm64", "x86_64": "amd64"}.get(platform.machine())
    if not arch:
        raise ConfigurationError("未能识别 Mac 芯片，请先安装 cloudflared。")
    target = folder / f"cloudflared-{VERSION}-{arch}"
    if target.is_file() and not target.is_symlink() and _verify(target, arch):
        return target
    print("首次跨网分享，正在下载 Cloudflare 官方工具（约 20 MB）…", flush=True)
    url = f"https://github.com/cloudflare/cloudflared/releases/download/{VERSION}/cloudflared-darwin-{arch}.tgz"
    try:
        with tempfile.TemporaryDirectory(dir=folder) as temp:
            archive, binary = Path(temp) / "release.tgz", Path(temp) / "cloudflared"
            subprocess.run(
                ["/usr/bin/curl", "-q", "--fail", "--silent", "--location", "--proto", "=https",
                 "--connect-timeout", "12", "--max-time", "120", "--retry", "1",
                 "--max-filesize", "33554432", "--output", str(archive), url],
                env=_environment(temp), check=True, timeout=155,
            )
            # Only copy a bounded regular file, never extract links or archive paths.
            with tarfile.open(archive, "r:gz") as package:
                member = package.getmember("cloudflared")
                if not member.isfile() or not 0 < member.size < 100 * 1024 * 1024:
                    raise ValueError
                with package.extractfile(member) as src, binary.open("xb") as dst:
                    shutil.copyfileobj(src, dst)
            if not _verify(binary, arch):
                raise ValueError
            binary.chmod(0o700)
            binary.replace(target)
    except (KeyError, ValueError, OSError, EOFError, tarfile.TarError, subprocess.SubprocessError):
        raise ConfigurationError(
            "跨网工具下载或校验失败。请换网络重试，或安装 cloudflared 后重新启动。"
        ) from None
    return target


@contextmanager
def tunnel(binary, port, timeout=45):
    """Wait for registration, not just the early URL announcement. Always reap the child."""
    with tempfile.TemporaryDirectory() as tmp:
        config = Path(tmp) / "config.yml"
        config.write_text("{}\n")
        args = [
            str(binary), "tunnel", "--config", str(config), "--no-autoupdate",
            "--protocol", "http2", "--no-chunked-encoding", "--grace-period", "2s",
            "--metrics", LOOPBACK + ":0", "--url", f"http://{LOOPBACK}:{port}",
        ]
        child = subprocess.Popen(args, stdin=subprocess.DEVNULL, stdout=subprocess.PIPE,
                                 stderr=subprocess.STDOUT, env=_environment(tmp), cwd=tmp)
        registered = threading.Event()
        origin = None

        def read_status():
            nonlocal origin
            # Do not log URLs or pass through diagnostics that may contain private data.
            for raw in child.stdout:
                line = raw.decode(errors="replace")
                if origin is None and (match := URL.search(line)):
                    origin = match[0]
                if "Registered tunnel connection" in line:
                    registered.set()

        reader = threading.Thread(target=read_status, daemon=True)
        reader.start()
        try:
            deadline = time.monotonic() + timeout
            while child.poll() is None and time.monotonic() < deadline:
                if origin and registered.is_set():
                    yield origin, child
                    return
                time.sleep(0.1)
            raise ConfigurationError(CONNECT_ERROR)
        finally:
            if child.poll() is None:
                child.terminate()
            try:
                child.wait(timeout=4)
            except subprocess.TimeoutExpired:
                child.kill()
                child.wait()
            reader.join(timeout=2)
            child.stdout.close()


def run(folder, settings, ready):
    binary = connector(folder)
    print("正在连接 Cloudflare，请稍候…", flush=True)
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as sock:
        # Keep this exact socket reserved until the connector exits.
        sock.bind((LOOPBACK, 0))
        port = sock.getsockname()[1]
        with tunnel(binary, port) as (origin, child):
            invite = secrets.token_hex(16)
            campus.apply_settings({
                **settings,
                "RBCC_CAMPUS_ORIGIN": origin,
                "RBCC_CAMPUS_BIND": LOOPBACK,
                "RBCC_CAMPUS_NETWORKS": LOOPBACK + "/32",
                "RBCC_CAMPUS_CODE": "yt_" + secrets.token_urlsafe(32),
            }, relay_invite=invite)
            config = uvicorn.Config(
                "backend.main:app", host=LOOPBACK, port=port, access_log=False, log_level="warning",
                proxy_headers=False, server_header=False, timeout_graceful_shutdown=3,
            )
            server = uvicorn.Server(config)
            worker = threading.Thread(target=server.run, kwargs={"sockets": [sock]}, daemon=True)
            worker.start()
            try:
                deadline = time.monotonic() + 30
                while worker.is_alive() and not server.started and time.monotonic() < deadline:
                    time.sleep(0.05)
                if not server.started or child.poll() is not None:
                    raise ConfigurationError("跨网服务未能启动。请重新运行 Yuntu-Share.command。")
                ready(f"{origin}/{invite}")
                while worker.is_alive() and child.poll() is None:
                    worker.join(0.4)
                raise ConfigurationError("跨网分享已断开。请重新运行 Yuntu-Share.command 并使用新二维码。")
            finally:
                server.should_exit = True
                worker.join(5)
