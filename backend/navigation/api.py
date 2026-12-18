"""Navigation preview API. Reuse the passenger session, never mutate a demo journey."""

from contextlib import closing
from typing import Annotated, Literal

from fastapi import APIRouter, Body, HTTPException, Request, Response
from pydantic import Field

from .. import accounts
from . import amap, planner, terminal
from .models import AtTerminal, Data, FromHome, Id, OutdoorOnly, Route


class Choice(Data):
    id: Id
    name: str
    driving: bool = False


class Catalog(Data):
    amap_ready: bool
    status: Literal["not_configured", "invalid", "training", "surveyed"]
    airport: str | None = None
    terminal: str | None = None
    map_version: str | None = None
    floors: list[Choice] = Field(default_factory=list)
    entries: list[Choice] = Field(default_factory=list)
    gates: list[Choice] = Field(default_factory=list)


def routes(connect):
    api = APIRouter(prefix="/api/v2", tags=["Navigation"])

    def owner(db, request):
        user = accounts.current(db, request)
        if not user:
            raise HTTPException(401, "Please sign in again.")
        return user

    @api.get("/navigation")
    def catalog(request: Request) -> Catalog:
        with closing(connect()) as db:
            owner(db, request)
        ready = amap.configured()
        try:
            loaded = terminal.load_pack()
        except (ValueError, OSError, RecursionError):
            return Catalog(amap_ready=ready, status="invalid")
        if not loaded:
            return Catalog(amap_ready=ready, status="not_configured")
        pack, version = loaded
        return Catalog(
            amap_ready=ready,
            status=pack.source,
            airport=pack.airport,
            terminal=pack.terminal,
            map_version=version,
            floors=[Choice(id=f.id, name=f.name) for f in pack.floors],
            entries=[Choice(id=e.id, name=e.name, driving=e.dropoff is not None) for e in pack.entries],
            gates=[Choice(id=g.id, name=g.name) for g in pack.gates],
        )

    @api.post("/routes")
    def preview(
        request: Request,
        query: Annotated[OutdoorOnly | FromHome | AtTerminal, Body(discriminator="kind")],
    ) -> Route:
        with closing(connect()) as db:
            user = owner(db, request)
            support = accounts.support_for(db, user)
        return planner.plan(query, wheelchair=bool(support and support.wheelchair))

    @api.get(
        "/maps/{version}/{floor_id}.glb",
        response_class=Response,
        responses={200: {"content": {"model/gltf-binary": {}}}},
    )
    def model(request: Request, version: Id, floor_id: Id):
        with closing(connect()) as db:
            owner(db, request)
        pack = terminal.require_pack(version)
        floor = next((f for f in pack.floors if f.id == floor_id), None)
        if not floor:
            raise HTTPException(404, "Unknown floor.")
        try:
            data = terminal.checked_glb(
                terminal.floor_file(terminal.location(), floor), floor.model_sha256
            )
        except (OSError, ValueError, RecursionError):
            raise HTTPException(503, "Floor model unavailable.") from None
        return Response(data, media_type="model/gltf-binary")

    return api
