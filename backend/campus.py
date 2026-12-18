"""Admission for a single, direct-TLS campus instance. No forwarded header trust."""

import hmac
import os
import re
import secrets
import time
from contextlib import closing
from dataclasses import dataclass
from ipaddress import IPv4Network, IPv6Network, ip_address, ip_network
from urllib.parse import urlsplit

from fastapi import Form, HTTPException, Request
from fastapi.responses import HTMLResponse, JSONResponse, RedirectResponse

from . import accounts

COOKIE = "__Host-yuntu_access"
LOGIN = "/campus/enter"
PAGES = ("/", "/t2")
HEADERS = {
    "Content-Security-Policy": (
        "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; "
        "img-src 'self' blob: data:; connect-src 'self'; worker-src 'self'; "
        "object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'"
    ),
    "Referrer-Policy": "same-origin",
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    "Cross-Origin-Resource-Policy": "same-origin",
    "Permissions-Policy": "geolocation=(), microphone=(), camera=()",
}


@dataclass(frozen=True, repr=False)
class Settings:
    origin: str
    networks: tuple[IPv4Network | IPv6Network, ...]
    code: bytes

    @classmethod
    def from_env(cls):
        origin = os.getenv("RBCC_CAMPUS_ORIGIN", "").strip().lower()
        parsed = urlsplit(origin)
        if (parsed.scheme != "https" or not parsed.hostname or parsed.username is not None
                or origin != f"https://{parsed.netloc}" or parsed.port == 0
                or not re.fullmatch(r"[a-z0-9.\[\]:-]+", parsed.netloc)
                or parsed.hostname in ("0.0.0.0", "::") or parsed.netloc.endswith(":")):
            raise ValueError("Set RBCC_CAMPUS_ORIGIN to the exact HTTPS origin, without a path.")
        if parsed.port == 443:
            origin = origin.removesuffix(":443")
        try:
            networks = tuple(ip_network(n.strip()) for n in
                             os.getenv("RBCC_CAMPUS_NETWORKS", "").split(","))
        except ValueError:
            raise ValueError("Set RBCC_CAMPUS_NETWORKS to the approved campus CIDRs.") from None
        if any(n.prefixlen == 0 for n in networks):
            raise ValueError("A catch-all network is not a campus network.")
        code = os.getenv("RBCC_CAMPUS_CODE", "")
        if (not re.fullmatch(r"[A-Za-z0-9_-]{20,128}", code)
                or code.startswith("sk-") or code in (
                    os.getenv("OPENAI_API_KEY"), os.getenv("DEEPSEEK_API_KEY"),
                    os.getenv("AMAP_WEB_SERVICE_KEY"), os.getenv("RBCC_STAFF_KEY"))):
            raise ValueError("Generate a separate random RBCC_CAMPUS_CODE using token_urlsafe(24).")
        return cls(origin, networks, code.encode())

    def allowed(self, request):
        if request.scope["scheme"] != "https" or not request.client:
            return False
        if request.headers.getlist("host") != [self.origin[8:]]:
            return False
        try:
            peer = ip_address(request.client.host)
        except ValueError:
            return False
        return any(peer in network for network in self.networks)

    def _sign(self, text):
        return hmac.digest(self.code, text.encode(), "sha256").hex()

    def issue(self):
        payload = f"{int(time.time())}.{secrets.token_urlsafe(18)}"
        return payload + "." + self._sign(payload)

    def valid(self, cookie):
        if not re.fullmatch(r"[0-9]{1,12}\.[A-Za-z0-9_-]{24}\.[0-9a-f]{64}", cookie):
            return False
        payload, signature = cookie.rsplit(".", 1)
        if not hmac.compare_digest(self._sign(payload), signature):
            return False
        age = int(time.time()) - int(payload.split(".")[0])
        return 0 <= age < accounts.LIFETIME


def install(app, settings, connect, web, ticket_size):
    template = (web / "campus.html").read_text(encoding="utf-8")

    def entrance(message="", status=200):
        # Only fixed server messages are interpolated. Never reflect user input.
        return HTMLResponse(template.replace("<!--error-->", message), status_code=status)

    @app.post(LOGIN)
    def enter(request: Request, code: str = Form("")):
        try:
            with closing(connect()) as db:
                accounts.limit(db, request, "campus-enter")
        except HTTPException as exc:
            if exc.status_code != 429:
                raise
            return entrance("尝试次数过多，请在一分钟后重试。", 429)
        if not secrets.compare_digest(code.strip().encode(), settings.code):
            return entrance("口令不正确，请向项目组确认。", 403)
        response = RedirectResponse("/", status_code=303)
        response.set_cookie(COOKIE, settings.issue(), secure=True, httponly=True,
                            samesite="strict", max_age=accounts.LIFETIME)
        return response

    def reject(request):
        path = request.scope["path"]
        if not settings.allowed(request):
            return JSONResponse({"detail": "仅限指定校园网通过 HTTPS 访问。"}, 403)
        if request.method not in ("GET", "HEAD"):
            if request.method != "POST" or request.headers.getlist("origin") != [settings.origin]:
                return JSONResponse({"detail": "请从云途校内入口提交。"}, 403)
            # The clients send fixed-length JSON, form data or one bounded ticket.
            length = request.headers.get("content-length", "")
            if not re.fullmatch(r"[0-9]{1,10}", length) or "transfer-encoding" in request.headers:
                return JSONResponse({"detail": "缺少有效的请求长度。"}, 411)
            limit = {LOGIN: 1024, "/api/v2/t2/ticket/scan": ticket_size}.get(path, 512 * 1024)
            if int(length) > limit:
                return JSONResponse({"detail": "提交内容过大。"}, 413)
            if path == LOGIN:
                return None
        elif path in ("/manifest.webmanifest", "/sw.js") or path.startswith("/app/"):
            return None
        if path == "/api/account/staff" or path.startswith(("/docs", "/redoc", "/openapi")):
            return JSONResponse({"detail": "Not Found"}, 404)
        if not settings.valid(request.cookies.get(COOKIE, "")):
            if path in PAGES and request.method == "GET":
                return entrance()
            return JSONResponse({"detail": "校内访问已过期，请刷新并重新输入口令。"}, 401)
        return None

    @app.middleware("http")
    async def admission(request, call_next):
        response = reject(request)
        if response is None:
            response = await call_next(request)
            if request.url.path == "/api/auth/logout" and response.status_code == 200:
                response.delete_cookie(COOKIE, secure=True, httponly=True, samesite="strict")
        response.headers.update(HEADERS)
        response.headers.setdefault("Cache-Control", "no-store")
        return response
