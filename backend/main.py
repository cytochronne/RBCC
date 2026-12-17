"""Local product API. Run with python -m uvicorn backend.main:app --port 8766."""

import json
import os
import sqlite3
import uuid
from contextlib import closing
from pathlib import Path
from typing import Any

import httpx
from fastapi import FastAPI, HTTPException
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field

from .airport import ROOT, AIRPORT, LIFT_ID
from .journey import fresh, apply_command, restore, view
from .runtime import ModelError

DB = Path(os.getenv("RBCC_DB", ROOT / ".rbcc" / "sessions.sqlite"))
WEB = ROOT / "frontend"
app = FastAPI(title="Yuntu | Airport departures", version="0.1.0")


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
        raise HTTPException(404, "Trip not found.")
    state = json.loads(row[0])
    if "activities" not in state["profile"]:
        raise HTTPException(409, "Your older trip is saved. Start a new trip on the current map.")
    # Migrate existing local sessions without disclosing the old flag in API or tool results.
    state.setdefault("_access", state["profile"].get("wheelchair", False))
    trial = state.get("live_trial", {})
    # Older versions allowed trials to override the saved setting. Never adopt
    # a trial computed with weaker constraints on a protected session.
    if state["_access"]:
        if state.get("preview") and state["preview"].get("wheelchair") is False:
            restore(state)
        if trial.get("profile", {}).get("wheelchair") is False:
            state.pop("live_trial")
            trial = {}
    for profile in (state["profile"], state.get("preview"), trial.get("profile")):
        if profile:
            profile.pop("wheelchair", None)
    for plan in (state["plan"], state.get("original"), state.get("failure"),
                 state.get("proposal"), trial.get("plan")):
        if plan and "NO_WHEELCHAIR_ROUTE" in plan["reason_codes"]:
            plan["reason_codes"] = [
                "NO_ROUTE" if code == "NO_WHEELCHAIR_ROUTE" else code for code in plan["reason_codes"]
            ]
    if state.get("alert"):
        state["alert"] = state["alert"].replace("No wheelchair route", "No route")
    for message in state["messages"]:
        if message["role"] == "assistant":
            message["text"] = message["text"].replace("No wheelchair route", "No route")
    state["closed"] = list(dict.fromkeys(LIFT_ID.get(k, k) for k in state["closed"]))
    return state


class Command(BaseModel):
    revision: int
    action: str = Field(max_length=32)
    args: dict[str, Any] = Field(default_factory=dict)


@app.post("/api/journeys")
def create():
    s = fresh(uuid.uuid4().hex)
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
    conflict = HTTPException(409, "The trip changed. Please retry with the latest version.")
    if command.revision != state["revision"]:
        raise conflict
    previous = state["plan"]["plan_version"], state["done"], state["reminder"]
    try:
        s = apply_command(state, command.action, command.args)
    except ModelError as exc:
        raise HTTPException(exc.status, str(exc)) from exc
    except httpx.TimeoutException as exc:
        raise HTTPException(504, "The model request timed out. Please retry.") from exc
    except httpx.HTTPStatusError as exc:
        raise HTTPException(
            502, f"The model service returned HTTP {exc.response.status_code}."
        ) from exc
    except httpx.HTTPError as exc:
        raise HTTPException(502, "Could not connect to the model service.") from exc
    except (ValueError, TypeError, KeyError) as e:
        raise HTTPException(
            422, str(e) if type(e) is ValueError else "Check your trip settings and time range."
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
def geometry():
    return AIRPORT


@app.get("/base-map.js")
def base_map():
    return FileResponse(ROOT / "simulator/web/map.js", media_type="text/javascript")


@app.get("/demo")
def demo_video():
    return FileResponse(WEB / "demo.html")


app.mount("/demo", StaticFiles(directory=ROOT / "demo"), name="demo_media")


@app.get("/")
def index():
    return FileResponse(WEB / "index.html", headers={"Cache-Control": "no-store"})


app.mount("/assets", StaticFiles(directory=WEB / "dist", check_dir=False), name="assets")
