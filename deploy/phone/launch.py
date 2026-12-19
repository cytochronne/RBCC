"""One command on the presenter's Mac. Guests use the existing Pages QR."""

import os
import socket
import subprocess
import threading
import time

import uvicorn

from . import SITE, publish, server
from .. import mac, relay
from ..campus import ConfigurationError

LIMITS = {"RBCC_CHAT_DAILY_LIMIT": "120", "RBCC_TICKET_DAILY_LIMIT": "20"}


def start():
    settings = mac.model_settings()
    if settings.get("RBCC_OFFLINE") != "0" or not settings.get("OPENAI_API_KEY"):
        raise ConfigurationError("请在项目 .env 配置 OPENAI_API_KEY 和 RBCC_OFFLINE=0。照片识别需要 OpenAI。")
    if settings.get("RBCC_AGENT_ENABLED", "1") != "1":
        raise ConfigurationError("请在 .env 设置 RBCC_AGENT_ENABLED=1。")
    for key in list(os.environ):
        if key.startswith(("RBCC_", "OPENAI_", "DEEPSEEK_", "AMAP_", "YUNTU_")):
            os.environ.pop(key)
    os.environ.update({**LIMITS, **settings, "RBCC_CAMPUS": "1"})
    mac._prepare_store()
    from backend import deepseek, usage

    config = deepseek.config()
    if not config or not usage.enabled("chat") or not usage.enabled("ticket"):
        raise ConfigurationError("请检查 .env 中的问答和机票识别额度，需为正整数。")
    print("云途 · 手机在线演示 60 分钟。已发布的二维码在演示期间可使用你的模型额度。")
    print("仅向 GitHub 同步临时服务地址、到期时间和验证公钥。请使用示例机票。")
    mac.show_limits()
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as sock:
        sock.bind((relay.LOOPBACK, 0))
        with relay.public_link(mac.PILOT, sock.getsockname()[1]) as (origin, child):
            app, metadata, direct = server.build(origin, config)
            runner = uvicorn.Server(uvicorn.Config(
                app, access_log=False, proxy_headers=False, server_header=False, log_level="critical",
                timeout_graceful_shutdown=3,
            ))
            task = threading.Thread(target=runner.run, kwargs={"sockets": [sock]}, daemon=True)
            task.start()
            remote = None
            try:
                deadline = time.monotonic() + 10
                while not runner.started and task.is_alive() and time.monotonic() < deadline:
                    time.sleep(0.05)
                if not runner.started or child.poll() is not None:
                    raise ConfigurationError("在线服务未能启动。")
                print("正在同步原来的 GitHub 二维码…", flush=True)
                remote = publish.announce(mac.PILOT, metadata)
                if remote:
                    print("已更新原二维码。首次同步可能需要约一分钟。手机上出现 AI on / 在线 AI 后即可使用。")
                    print("投屏页面  " + SITE + "share.html")
                    try:
                        mac._run("/usr/bin/open", SITE + "share.html")
                    except (OSError, subprocess.SubprocessError):
                        pass
                    mac.show_url(SITE)
                    print("如果现场无法连接 GitHub，可用本场临时链接  " + direct)
                else:
                    print("GitHub 未能同步，原码保持离线。请改扫下方本场二维码，用法相同。")
                    mac.show_invite(direct, lan=True, relay=True)
                    mac.show_url(direct)
                print("保持 Mac 唤醒。按 Control + C 停止。", flush=True)
                while task.is_alive() and child.poll() is None:
                    if time.time() >= metadata["expires"]:
                        print("在线演示已到期。")
                        return
                    task.join(0.4)
                raise ConfigurationError("隧道连接已中断。重新运行 ./Yuntu-Online.command 即可恢复。")
            finally:
                original = metadata.copy()
                metadata["live"] = False
                runner.should_exit = True
                task.join(5)
                if remote:
                    print("已停止接收请求，正在恢复离线模式…", flush=True)
                    try:
                        publish.update(mac.PILOT, remote, original, closing=True)
                    except publish.ERRORS:
                        print("未能清理临时地址。服务已关闭，旧地址将自动失效。")
