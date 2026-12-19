"""A single temporary browser demo. No account, Expo pairing or general API routes."""

import base64
import os
import secrets
import time
from ipaddress import IPv4Network

from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import ec, utils
from fastapi import Depends, FastAPI, HTTPException, Request
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse, Response

from .. import expo
from ..providers import provider
from . import SITE, assets

PAGE_ORIGIN = SITE.rstrip("/").rsplit("/", 1)[0]
DURATION = 60 * 60


def b64(data):
    return base64.b64encode(data).decode("ascii")


def build(origin, config):
    from backend import usage, vision, deepseek
    from backend.campus import Settings

    if os.getenv("RBCC_CAMPUS") != "1" or not provider(origin):
        raise ValueError("Expected a quota-controlled temporary HTTPS demo.")
    # Only the local tunnel may supply the trusted peer for the existing IP budgets.
    guard = Settings(origin, (IPv4Network("127.0.0.1/32"),), b"", relay=True)
    allowed = (origin, PAGE_ORIGIN)
    signing = ec.generate_private_key(ec.SECP256R1())
    public = signing.public_key().public_bytes(
        serialization.Encoding.DER, serialization.PublicFormat.SubjectPublicKeyInfo
    )
    metadata = dict(live=True, origin=origin, expires=int(time.time()) + DURATION, public=b64(public))
    invitation = "/" + secrets.token_hex(16)
    sessions = set()
    files = assets()
    app = FastAPI(openapi_url=None, docs_url=None, redoc_url=None, redirect_slashes=False)
    app.add_middleware(CORSMiddleware, allow_origins=list(allowed),
                       allow_methods=["POST"], allow_headers=["Content-Type", "X-Yuntu-Session"],
                       max_age=300)

    @app.middleware("http")
    async def boundary(request, next_request):
        path = request.url.path
        if not metadata["live"] or time.time() >= metadata["expires"] or not guard.allowed(request):
            return Response(status_code=403)
        if request.method != "GET":
            if (request.headers.getlist("origin") not in [[v] for v in allowed]
                    or path not in {"/open", "/ask", "/scan"}):
                return Response(status_code=403)
            if request.method == "POST":
                size = request.headers.get("content-length", "")
                limit = {"/open": 256, "/ask": 32 * 1024, "/scan": 3 * 1024 * 1024}[path]
                if (not size.isascii() or not size.isdecimal() or len(size) > 8 or int(size) > limit
                        or request.headers.get("transfer-encoding")):
                    return Response(status_code=413)
                if request.headers.get("content-type", "").split(";")[0] != "application/json":
                    return Response(status_code=415)
        response = await next_request(request)
        response.headers["Cache-Control"] = "no-store"
        response.headers["Referrer-Policy"] = "no-referrer"
        response.headers["X-Content-Type-Options"] = "nosniff"
        response.headers["X-Frame-Options"] = "DENY"
        return response

    @app.exception_handler(RequestValidationError)
    async def invalid(request, exc):
        return JSONResponse({"error": "invalid"}, status_code=422)

    @app.get("/session.json")
    async def discovery():
        return metadata

    @app.post("/open")
    async def open_session(request: Request):
        try:
            data = await request.json()
            challenge = base64.b64decode(data["challenge"], validate=True)
            if len(challenge) != 32:
                raise ValueError()
        except (KeyError, ValueError, TypeError, RecursionError):
            raise HTTPException(400) from None
        token = request.headers.get("x-yuntu-session")
        if token not in sessions:
            if len(sessions) >= 1500:
                raise HTTPException(429)
            token = secrets.token_urlsafe(24)
            sessions.add(token)
        # A reallocated tunnel cannot claim a cached announcement from a previous run.
        der = signing.sign(challenge, ec.ECDSA(hashes.SHA256()))
        r, s = utils.decode_dss_signature(der)
        return {"signature": b64(r.to_bytes(32, "big") + s.to_bytes(32, "big")),
                "session": token, "chat": bool(config) and usage.enabled("chat"),
                "provider": "DeepSeek" if config and config[0] == deepseek.ENDPOINT else "OpenAI",
                "scan": bool(vision.api_key()) and usage.enabled("ticket")}

    async def authorized(request: Request):
        token = request.headers.get("x-yuntu-session")
        if token not in sessions:
            raise HTTPException(403)
        request.state.demo_subject = "phone/" + token

    app.include_router(expo.model_routes(config), dependencies=[Depends(authorized)])

    @app.get("/{asset}")
    async def file(asset: str):
        if "/" + asset == invitation:
            asset = "index.html"
        if asset not in files:
            raise HTTPException(404)
        types = {"html": "text/html", "webmanifest": "application/manifest+json", "js": "text/javascript",
                 "png": "image/png", "bin": "application/octet-stream", "txt": "text/plain"}
        return Response(files[asset], media_type=types[asset.rsplit(".", 1)[1]])

    return app, metadata, origin + invitation
