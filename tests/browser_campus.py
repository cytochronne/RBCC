"""Run after building frontend/dist: python3 tests/browser_campus.py.

Use RBCC_CAPTURE for optional screenshots. Chromium emulates phone layouts and
standalone display mode. This does not install a PWA or change system trust.
"""

import base64
import hashlib
import os
import secrets
import shutil
import socket
import sys
import tempfile
import threading
import time
from contextlib import contextmanager
from ipaddress import IPv4Address
from pathlib import Path
from unittest.mock import patch

import uvicorn
from cryptography import x509
from cryptography.hazmat.primitives.serialization import Encoding, PublicFormat
from playwright.sync_api import expect, sync_playwright

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from deploy.pilot_tls import issue

LOOPBACK = "127.0.0.1"


@contextmanager
def service():
    with tempfile.TemporaryDirectory() as folder, socket.socket() as sock:
        cert, key, _ = issue(Path(folder), IPv4Address(LOOPBACK))
        public_key = x509.load_pem_x509_certificate(cert.read_bytes()).public_key()
        spki = public_key.public_bytes(Encoding.DER, PublicFormat.SubjectPublicKeyInfo)
        pin = base64.b64encode(hashlib.sha256(spki).digest()).decode("ascii")
        sock.bind((LOOPBACK, 0))
        origin = f"https://{LOOPBACK}:{sock.getsockname()[1]}"
        code = secrets.token_urlsafe(24)
        db = Path(folder) / "sessions.sqlite"
        # Set campus mode before importing backend so it never loads a developer .env.
        with patch.dict(os.environ, {
            "RBCC_CAMPUS": "1", "RBCC_CAMPUS_CODE": code, "RBCC_CAMPUS_ORIGIN": origin,
            "RBCC_CAMPUS_NETWORKS": LOOPBACK + "/32", "RBCC_OFFLINE": "1", "RBCC_DB": str(db),
            "AMAP_WEB_SERVICE_KEY": "", "OPENAI_API_KEY": "", "DEEPSEEK_API_KEY": "",
        }):
            from backend import main

            with patch.object(main, "DB", db):
                config = uvicorn.Config(
                    main.create_app(), host=LOOPBACK, proxy_headers=False, log_level="error",
                    ssl_certfile=str(cert), ssl_keyfile=str(key),
                )
                server = uvicorn.Server(config)
                thread = threading.Thread(target=server.run, kwargs={"sockets": [sock]}, daemon=True)
                thread.start()
                try:
                    deadline = time.monotonic() + 15
                    while thread.is_alive() and not server.started and time.monotonic() < deadline:
                        time.sleep(0.02)
                    assert server.started, "Loopback HTTPS server failed to start"
                    yield origin, code, pin
                finally:
                    server.should_exit = True
                    thread.join(10)
                    assert not thread.is_alive(), "Loopback HTTPS server failed to stop"


def check_cache(page, origin):
    entries = page.evaluate("""async () => {
        const entries = [];
        for (const name of await caches.keys()) {
            const cache = await caches.open(name);
            for (const req of await cache.keys()) entries.push(req.url);
        }
        return entries.sort();
    }""")
    assert entries == [origin + "/app/icon-192.png", origin + "/app/offline.html"], (
        "Cache Storage must contain only the offline page and its icon"
    )


def check(page, origin, code, platform):
    page.set_default_timeout(45000)
    context = page.context
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))

    def local_only(route):
        if route.request.url.startswith(origin + "/"):
            route.continue_()
        else:
            errors.append("Unexpected external request")
            route.abort()

    context.route("**/*", local_only)

    def button(name):
        return page.get_by_role("button", name=name, exact=True)

    def capture(stage):
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        if folder := os.getenv("RBCC_CAPTURE"):
            target = Path(folder)
            target.mkdir(exist_ok=True, parents=True)
            page.screenshot(path=target / f"campus-{platform}-{stage}.png", animations="disabled")

    entry = page.get_by_label("校内试用口令", exact=True)
    page.goto(origin)
    expect(entry).to_be_visible()
    assert page.evaluate("window.isSecureContext")
    assert page.evaluate("fetch('/api/account').then(r => r.status)") == 401
    manifest = page.evaluate("fetch('/manifest.webmanifest').then(r => r.json())")
    assert manifest["display"] == "standalone" and manifest["start_url"] == "/"
    capture("admission")

    entry.fill(code)
    with page.expect_response(origin + "/campus/enter") as admission, \
            page.expect_response(origin + "/api/auth/guest") as guest:
        button("进入行程规划").click()
    assert admission.value.status == 303 and admission.value.request.method == "POST"
    assert guest.value.ok and guest.value.json()["guest"]
    expect(page).to_have_url(origin + "/")
    cookie = next(c for c in context.cookies() if c["name"] == "__Host-yuntu_access")
    assert cookie["secure"] and cookie["httpOnly"] and cookie["sameSite"] == "Strict"
    page.wait_for_function("navigator.serviceWorker.controller?.scriptURL === location.origin + '/sw.js'")

    button("2D").click()
    if button("展开行程").is_visible():
        button("展开行程").click()
    button("安装云途").click()
    dialog = page.get_by_role("dialog", name="安装云途")
    expect(dialog).to_be_visible()
    expect(dialog).to_contain_text("离线时不会显示你的行程")
    if platform == "ios":
        expect(dialog).to_contain_text("Safari")
        expect(dialog).to_contain_text("添加到主屏幕")
    elif not button("立即安装").is_visible():
        expect(dialog).to_contain_text("Chrome")
        expect(dialog).to_contain_text("安装应用")
    capture("install")
    button("关闭安装说明").click()
    with page.expect_response(origin + "/api/v2/t2/plan") as plan:
        button("试跑全程").click()
    assert plan.value.ok and "no-store" in plan.value.headers["cache-control"]
    stages = plan.value.json()["stages"]
    assert stages[-1]["kind"] == "gate" and any(s["kind"] == "security" for s in stages)
    expect(button("开始 Live")).to_be_visible()
    check_cache(page, origin)

    # Go offline with an active itinerary. Neither the account nor the flight
    # should surface on a launch, including the alternate /t2 entry point.
    context.set_offline(True)
    try:
        offline = page.goto(origin + ("/" if platform == "ios" else "/t2"))
        assert offline and offline.from_service_worker
        expect(page.get_by_role("heading", name="暂时无法连接云途")).to_be_visible()
        expect(page.locator("body")).not_to_contain_text(plan.value.request.post_data_json["gate"])
        assert page.evaluate("fetch('/api/account').then(() => false, () => true)")
        check_cache(page, origin)
        capture("offline")
    finally:
        context.set_offline(False)

    # Headless Chromium ignores display-mode in Emulation.setEmulatedMedia.
    # Model the two platform signals on the next launch only. Everything else
    # (service worker, online recovery, session checks) uses the real browser.
    if platform == "ios":
        page.add_init_script("Object.defineProperty(navigator, 'standalone', {value: true})")
    else:
        page.add_init_script("""{
            const media = window.matchMedia.bind(window);
            window.matchMedia = query => {
                const result = media(query);
                if (query === '(display-mode: standalone)')
                    Object.defineProperty(result, 'matches', {value: true});
                return result;
            };
        }""")
    page.get_by_role("link", name="重新连接").click()
    expect(button("个人需求")).to_be_enabled()
    expect(button("试跑全程")).to_have_count(1)
    expect(button("安装云途")).to_have_count(0)
    button("个人需求").click()
    with page.expect_response(origin + "/api/auth/logout") as logout:
        button("退出校内试用").click()
    assert logout.value.ok
    expect(entry).to_be_visible()
    assert not any(c["name"] == "__Host-yuntu_access" for c in context.cookies())
    assert page.evaluate("fetch('/api/account').then(r => r.status)") == 401
    check_cache(page, origin)
    assert not errors, errors


if __name__ == "__main__":
    expect.set_options(timeout=45000)
    with service() as (origin, code, pin), sync_playwright() as pw:
        browser = pw.chromium.launch(
            executable_path=os.getenv("RBCC_TEST_CHROMIUM") or shutil.which("chromium"),
            args=[
                "--disable-background-networking", "--disable-webgl",
                "--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1",
                "--ignore-certificate-errors-spki-list=" + pin,
            ],
        )
        try:
            for platform, device in [("ios", "iPhone 13"), ("android", "Pixel 5")]:
                context = browser.new_context(
                    user_agent=pw.devices[device]["user_agent"], viewport=pw.devices[device]["viewport"],
                    has_touch=True, is_mobile=True, device_scale_factor=2, reduced_motion="reduce",
                )
                try:
                    check(context.new_page(), origin, code, platform)
                    print(f"Passed campus PWA in Chromium ({platform} emulation)", flush=True)
                finally:
                    context.close()
        finally:
            browser.close()
