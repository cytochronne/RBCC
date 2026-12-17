"""Local demo passengers. Account records never enter the agent's journey context."""

import hashlib
import os
import secrets
import sqlite3
import time
from contextlib import closing
from pathlib import Path
from typing import Literal

from cryptography.fernet import Fernet, InvalidToken
from fastapi import APIRouter, HTTPException, Request, Response
from pydantic import BaseModel, ConfigDict, Field, SecretStr

COOKIE = "gatemate_session"
LIFETIME = 12 * 3600


class Preferences(BaseModel):
    model_config = ConfigDict(extra="forbid")
    gender: Literal["unspecified", "female", "male", "other"] = "unspecified"
    prefer: Literal["time", "walk", "wait"] = "time"
    frequency: Literal["unspecified", "first", "occasional", "frequent"] = "unspecified"


class Support(BaseModel):
    model_config = ConfigDict(extra="forbid", strict=True)
    age_group: Literal["under16", "young", "adult", "senior"] | None = None
    pregnant: bool | None = None
    disability: bool | None = None
    wheelchair: bool | None = None


class Credentials(BaseModel):
    model_config = ConfigDict(extra="forbid")
    user_id: str = Field(pattern=r"^[a-zA-Z0-9_-]{3,32}$")
    password: SecretStr = Field(min_length=8, max_length=128)


class Registration(Credentials):
    preferences: Preferences = Field(default_factory=Preferences)
    support: Support = Field(default_factory=Support)


class Unlock(BaseModel):
    key: SecretStr = Field(max_length=256)


def initialize(db):
    db.execute("""CREATE TABLE IF NOT EXISTS passengers(
        owner TEXT PRIMARY KEY, user_id TEXT UNIQUE COLLATE NOCASE NOT NULL,
        salt BLOB NOT NULL, verifier BLOB NOT NULL, preferences TEXT NOT NULL, support BLOB NOT NULL
    )""")
    db.execute("""CREATE TABLE IF NOT EXISTS web_sessions(
        token TEXT PRIMARY KEY, owner TEXT NOT NULL, expires INTEGER NOT NULL
    )""")
    db.execute("""CREATE TABLE IF NOT EXISTS trip_owners(
        id TEXT PRIMARY KEY, owner TEXT NOT NULL, finished INTEGER DEFAULT 0
    )""")
    db.execute("CREATE INDEX IF NOT EXISTS trips_by_passenger ON trip_owners(owner)")
    db.execute("""CREATE TABLE IF NOT EXISTS login_limits(
        scope TEXT PRIMARY KEY, attempts INTEGER NOT NULL, until_s INTEGER NOT NULL
    )""")


def key_file(db, filename, create=False):
    db_path = Path(db.execute("PRAGMA database_list").fetchone()[2])
    path = db_path.with_name(db_path.name + ".keys") / filename
    if create:
        path.parent.mkdir(mode=0o700, exist_ok=True)
        try:
            fd = os.open(path, os.O_CREAT | os.O_EXCL | os.O_WRONLY, 0o600)
        except FileExistsError:
            pass
        else:
            with os.fdopen(fd, "wb") as out:
                out.write(
                    Fernet.generate_key()
                    if filename == "profiles"
                    else secrets.token_urlsafe(24).encode()
                )
    try:
        return path.read_bytes().strip()
    except OSError as exc:
        raise HTTPException(503, "Local account key unavailable.") from exc


def staff_key(db, create=False):
    configured = os.getenv("RBCC_STAFF_KEY", "").strip()
    if configured:
        if len(configured) < 12:
            raise HTTPException(503, "Configure a staff key of at least 12 characters.")
        return configured.encode()
    return key_file(db, "staff", create)


def support_for(db, owner):
    row = db.execute("SELECT support FROM passengers WHERE owner=?", (owner,)).fetchone()
    if not row:
        return None
    try:
        data = Fernet(key_file(db, "profiles")).decrypt(row[0])
        return Support.model_validate_json(data)
    except (InvalidToken, ValueError) as exc:
        raise HTTPException(
            503, "Cannot read private settings. Check the local account key."
        ) from exc


def digest(request):
    return hashlib.sha256(request.cookies.get(COOKIE, "").encode()).hexdigest()


def current(db, request):
    row = db.execute(
        "SELECT owner FROM web_sessions WHERE token=? AND expires>?",
        (digest(request), int(time.time())),
    ).fetchone()
    return row[0] if row else None


def issue(db, request, response, owner):
    token = secrets.token_urlsafe(32)
    now = int(time.time())
    db.execute("DELETE FROM web_sessions WHERE token=? OR expires<=?", (digest(request), now))
    db.execute(
        "INSERT INTO web_sessions VALUES(?,?,?)",
        (hashlib.sha256(token.encode()).hexdigest(), owner, now + LIFETIME),
    )
    response.set_cookie(
        COOKIE,
        token,
        max_age=LIFETIME,
        httponly=True,
        samesite="strict",
        secure=request.url.scheme == "https",
    )
    return owner


def guest_id():
    return "guest-" + secrets.token_hex(16)


def who(db, owner):
    if not owner:
        return None
    last = db.execute(
        "SELECT id FROM trip_owners WHERE owner=? ORDER BY rowid DESC LIMIT 1", (owner,)
    ).fetchone()
    account = db.execute(
        "SELECT user_id,preferences FROM passengers WHERE owner=?", (owner,)
    ).fetchone()
    trips = db.execute(
        "SELECT COUNT(*) FROM trip_owners WHERE owner=? AND finished=1", (owner,)
    ).fetchone()[0]
    prefs = Preferences.model_validate_json(account[1]) if account else Preferences()
    return dict(
        user_id=account[0] if account else None,
        guest=not account,
        journey_id=last[0] if last else None,
        completed_trips=trips,
        **prefs.model_dump(),
    )


def require_trip(db, request, jid):
    owner = current(db, request)
    if not owner:
        raise HTTPException(401, "Please sign in again.")
    if not db.execute("SELECT 1 FROM trip_owners WHERE owner=? AND id=?", (owner, jid)).fetchone():
        raise HTTPException(404, "Trip not found.")
    return owner


def password_hash(password, salt):
    return hashlib.scrypt(
        password.get_secret_value().encode(),
        salt=salt,
        n=2**15,
        r=8,
        p=1,
        maxmem=64 * 1024 * 1024,
        dklen=32,
    )


def limit(db, request, operation):
    scope = operation + ":" + (request.client.host if request.client else "local")
    now = int(time.time())
    with db:
        db.execute("DELETE FROM login_limits WHERE until_s<=?", (now,))
        db.execute(
            """INSERT INTO login_limits VALUES(?,1,?)
                   ON CONFLICT(scope) DO UPDATE SET attempts=attempts+1""",
            (scope, now + 60),
        )
        count = db.execute("SELECT attempts FROM login_limits WHERE scope=?", (scope,)).fetchone()[
            0
        ]
    if count > 10:
        raise HTTPException(429, "Too many attempts. Try again in a minute.")


def routes(connect):
    api = APIRouter(prefix="/api")

    @api.get("/account")
    def account(request: Request):
        with closing(connect()) as db:
            return who(db, current(db, request))

    @api.post("/auth/guest")
    def guest(request: Request, response: Response):
        with closing(connect()) as db, db:
            return who(db, issue(db, request, response, guest_id()))

    @api.post("/auth/register")
    def register(body: Registration, request: Request, response: Response):
        with closing(connect()) as db, db:
            limit(db, request, "register")
            owner, salt = secrets.token_hex(16), secrets.token_bytes(16)
            key = key_file(db, "profiles", create=True)
            if not os.getenv("RBCC_STAFF_KEY", "").strip():
                staff_key(db, create=True)
            encrypted = Fernet(key).encrypt(body.support.model_dump_json().encode())
            try:
                db.execute(
                    "INSERT INTO passengers VALUES(?,?,?,?,?,?)",
                    (
                        owner,
                        body.user_id,
                        salt,
                        password_hash(body.password, salt),
                        body.preferences.model_dump_json(),
                        encrypted,
                    ),
                )
            except sqlite3.IntegrityError as exc:
                raise HTTPException(409, "Choose a different passenger ID.") from exc
            return who(db, issue(db, request, response, owner))

    @api.post("/auth/login")
    def login(body: Credentials, request: Request, response: Response):
        with closing(connect()) as db, db:
            limit(db, request, "login")
            row = db.execute(
                "SELECT owner,salt,verifier FROM passengers WHERE user_id=?", (body.user_id,)
            ).fetchone()
            check = password_hash(body.password, row[1] if row else bytes(16))
            if not row or not secrets.compare_digest(check, row[2]):
                raise HTTPException(401, "Passenger ID or password is incorrect.")
            return who(db, issue(db, request, response, row[0]))

    @api.post("/auth/logout")
    def logout(request: Request, response: Response):
        with closing(connect()) as db, db:
            db.execute("DELETE FROM web_sessions WHERE token=?", (digest(request),))
            response.delete_cookie(COOKIE)
            return {"ok": True}

    @api.post("/account/preferences")
    def preferences(body: Preferences, request: Request):
        with closing(connect()) as db, db:
            owner = current(db, request)
            if not db.execute(
                "UPDATE passengers SET preferences=? WHERE owner=?", (body.model_dump_json(), owner)
            ).rowcount:
                raise HTTPException(403, "Sign in with a passenger account.")
            return who(db, owner)

    @api.post("/account/staff")
    def staff(body: Unlock, request: Request):
        with closing(connect()) as db:
            owner = current(db, request)
            if not owner or owner.startswith("guest-"):
                raise HTTPException(403, "Sign in with a passenger account.")
            limit(db, request, "staff")
            key = staff_key(db)
            if not key or not secrets.compare_digest(key, body.key.get_secret_value().encode()):
                raise HTTPException(403, "Staff access denied.")
            return support_for(db, owner)

    return api
