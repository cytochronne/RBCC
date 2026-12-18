"""Yuntu 云途 web service for Guangzhou Baiyun T2."""

import os
import sqlite3
from pathlib import Path

from fastapi import FastAPI
from fastapi.exceptions import RequestValidationError
from fastapi.responses import FileResponse, JSONResponse
from fastapi.staticfiles import StaticFiles

from . import WEB_VERSION, accounts, equipment, tickets
from .navigation import access, t2

ROOT = Path(__file__).resolve().parents[1]
DB = Path(os.getenv("RBCC_DB", ROOT / ".rbcc" / "sessions.sqlite"))
WEB = ROOT / "frontend"
app = FastAPI(title="Yuntu 云途 | Baiyun T2", version=WEB_VERSION)


def connect():
    DB.parent.mkdir(exist_ok=True, parents=True)
    db = sqlite3.connect(DB)
    accounts.initialize(db)
    equipment.initialize(db)
    return db


app.include_router(accounts.routes(connect))
app.include_router(access.routes(connect))
app.include_router(t2.routes(connect))
app.include_router(tickets.routes(connect))
app.include_router(equipment.routes(connect))


@app.exception_handler(RequestValidationError)
async def invalid_data(request, exc):
    # Don't echo password, operator key or support fields on validation errors.
    if request.url.path.startswith("/api/v2/t2/equipment"):
        return JSONResponse({"detail": "请检查设备、站点和当前位置。"}, status_code=422)
    return JSONResponse({"detail": "Check the submitted fields and try again."}, status_code=422)


@app.middleware("http")
async def private_responses(request, call_next):
    response = await call_next(request)
    if request.url.path.startswith("/api/"):
        response.headers["Cache-Control"] = "no-store"
    return response


@app.get("/t2")
@app.get("/")
def index():
    return FileResponse(WEB / "index.html", headers={"Cache-Control": "no-store"})


app.mount("/assets", StaticFiles(directory=WEB / "dist", check_dir=False), name="assets")
