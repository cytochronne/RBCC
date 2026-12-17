"""Local product API. Run with python -m uvicorn backend.main:app --port 8766."""

import json
import os
import sqlite3
import uuid
from contextlib import closing
from pathlib import Path
from typing import Any

from fastapi import FastAPI, HTTPException
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field

from .airport import ROOT, AIRPORT
from . import baiyun
from .journey import fresh, apply_command, view
from .ticket import router as ticket_router

DB = Path(os.getenv("RBCC_DB", ROOT / ".rbcc" / "sessions.sqlite"))
WEB = ROOT / "frontend"
app = FastAPI(title="云途 · 出发助手", version="0.1.0")
app.include_router(ticket_router)


def connect():
    DB.parent.mkdir(exist_ok=True, parents=True)
    db = sqlite3.connect(DB)
    db.execute(
        "CREATE TABLE IF NOT EXISTS journeys(id TEXT PRIMARY KEY, revision INTEGER, state TEXT)"
    )
    db.execute(
        """CREATE TABLE IF NOT EXISTS decisions(
        id TEXT, revision INTEGER, at_s INTEGER, action TEXT, plan TEXT, progress TEXT,
        PRIMARY KEY(id,revision))"""
    )
    return db


def load(jid):
    with closing(connect()) as db:
        row = db.execute("SELECT state FROM journeys WHERE id=?", (jid,)).fetchone()
    if row is None:
        raise HTTPException(404, "行程不存在")
    return json.loads(row[0])


class Command(BaseModel):
    revision: int
    action: str = Field(max_length=32)
    args: dict[str, Any] = Field(default_factory=dict)


class LegacyScenario(BaseModel, extra="forbid"):
    """The original browser client sends an empty JSON object."""


@app.post("/api/journeys")
def create(scenario: baiyun.Scenario | LegacyScenario | None = None):
    demo = scenario.model_dump() if isinstance(scenario, baiyun.Scenario) else None
    s = fresh(uuid.uuid4().hex, scenario=demo)
    with closing(connect()) as db, db:
        db.execute("INSERT INTO journeys VALUES(?,?,?)", (s["id"], 0, json.dumps(s)))
        log(db, s, "create")
    return view(s)


def log(db, s, action):
    db.execute(
        "INSERT INTO decisions VALUES(?,?,?,?,?,?)",
        (
            s["id"],
            s["revision"],
            s["now"],
            action,
            json.dumps({"plan": s["plan"], "proposal": s["proposal"], "failure": s.get("failure")}),
            json.dumps(
                dict(
                    done=s["done"],
                    gate=s["gate"],
                    mode=s["mode"],
                    profile=s["profile"],
                    preview=s["preview"],
                    closed=s["closed"],
                    reminder=s["reminder"],
                )
            ),
        ),
    )


@app.get("/api/journeys/{jid}")
def read(jid: str):
    return view(load(jid))


@app.post("/api/journeys/{jid}/commands")
def execute(jid: str, command: Command):
    state = load(jid)
    conflict = HTTPException(409, "行程已更新，已重新读取，请重试")
    if command.revision != state["revision"]:
        raise conflict
    previous = state["plan"]["plan_version"], state["done"], state["reminder"]
    try:
        s = apply_command(state, command.action, command.args)
    except (ValueError, TypeError, KeyError) as e:
        raise HTTPException(
            422, str(e) if type(e) is ValueError else "请检查行程条件和时间范围"
        ) from e
    with closing(connect()) as db, db:
        result = db.execute(
            "UPDATE journeys SET revision=?,state=? WHERE id=? AND revision=?",
            (s["revision"], json.dumps(s), jid, command.revision),
        )
        if result.rowcount != 1:
            raise conflict
        if (
            command.action != "advance"
            or s.get("alert")
            or previous != (s["plan"]["plan_version"], s["done"], s["reminder"])
        ):
            log(db, s, command.action)
    return view(s)


@app.get("/api/map")
def geometry(terminal: str = "T1"):
    return baiyun.MAP if terminal == "T2" else AIRPORT


@app.get("/base-map.js")
def base_map():
    return FileResponse(ROOT / "simulator/web/map.js", media_type="text/javascript")


@app.get("/demo")
def demo_video():
    return FileResponse(ROOT / "demo/Yuntu-ZH-EN.mp4", media_type="video/mp4")


@app.get("/")
def index():
    return FileResponse(WEB / "index.html", headers={"Cache-Control": "no-store"})


app.mount("/assets", StaticFiles(directory=WEB / "dist", check_dir=False), name="assets")
