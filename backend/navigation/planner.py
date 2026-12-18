"""Compose a departure-now drive, a transfer and an indoor movement estimate."""

from datetime import UTC, datetime, timedelta
from math import asin, cos, radians, sin, sqrt

from fastapi import HTTPException

from algorithms.routing import Blocked, Router

from . import amap, terminal
from .models import FromHome, Handoff, IndoorLeg, Leg, OutdoorOnly, Route


def separation_m(a, b):
    # Guard against routes snapped to a nearby road or the wrong terminal.
    dlat, dlng = radians(b.lat - a.lat), radians(b.lng - a.lng)
    h = sin(dlat / 2) ** 2 + cos(radians(a.lat)) * cos(radians(b.lat)) * sin(dlng / 2) ** 2
    return 12742000 * asin(min(1, sqrt(h)))


def indoor_path(pack, version, entry, gate, step_free, speed):
    edges = {e.id: e for e in pack.edges if e.open}
    segments = []
    # A control point must be reached in order. Do not walk through a later
    # checkpoint, another gate, or an unrelated checkpoint as a shortcut.
    controlled = {node for g in pack.gates for node in [*g.checkpoints, g.node]}
    cursor = entry.node
    for stop in [*gate.checkpoints, gate.node]:
        if stop == cursor:
            continue
        allowed = {cursor, stop}
        graph = [
            {
                "id": e.id,
                "src": e.src,
                "dst": e.dst,
                "metres": e.distance_m,
                "extra": e.extra_s,
                "kind": e.kind,
                "both": e.both,
                "step_free": e.step_free,
                "condition": None,
                "guard": None,
            }
            for e in edges.values()
            if not ({e.src, e.dst} & (controlled - allowed))
        ]
        router = Router(
            {"edges": graph, "notices": []},
            {"step_free": step_free, "speed": speed},
            {"international": False},
        )
        try:
            moves = router.path(cursor, stop, 0)
        except Blocked:
            raise HTTPException(422, "No usable path through the required checkpoints.") from None
        for move in moves:
            edge = edges[move["edge_id"]]
            a, b = pack.nodes[move["src"]], pack.nodes[move["dst"]]
            via = edge.via_m if move["src"] == edge.src else list(reversed(edge.via_m))
            segments.append(
                Leg(
                    edge_id=edge.id,
                    kind=edge.kind,
                    src=move["src"],
                    dst=move["dst"],
                    from_floor=a.floor,
                    to_floor=b.floor,
                    points_m=[a.xyz_m, *via, b.xyz_m],
                    distance_m=edge.distance_m,
                    duration_s=move["duration_s"],
                )
            )
        cursor = stop
    return IndoorLeg(
        airport=pack.airport,
        terminal=pack.terminal,
        map_version=version,
        source=pack.source,
        distance_m=round(sum(x.distance_m for x in segments), 2),
        duration_s=sum(x.duration_s for x in segments),
        segments=segments,
    )


def plan(query, *, wheelchair=False, speed=0.8):
    now = datetime.now(UTC).replace(microsecond=0)
    if isinstance(query, OutdoorOnly):
        drive = amap.driving(query.origin, query.destination)
        return Route(
            calculated_at=now, outdoor=drive, movement_end=now + timedelta(seconds=drive.duration_s)
        )

    pack = terminal.require_pack(query.map_version)
    entry = next((e for e in pack.entries if e.id == query.entry_id), None)
    gate = next((g for g in pack.gates if g.id == query.gate_id), None)
    if not entry or not gate:
        raise HTTPException(422, "Select an entrance and gate on this map.")
    accessible = wheelchair or query.step_free
    coming = isinstance(query, FromHome)
    if coming:
        if pack.source != "surveyed" or not entry.dropoff:
            raise HTTPException(422, "No verified vehicle drop-off for this entrance.")
        if accessible and not entry.step_free_transfer:
            raise HTTPException(422, "Step-free access at this drop-off is unconfirmed.")
    # Resolve constraints before transmitting an origin to any external service.
    inside = indoor_path(pack, query.map_version, entry, gate, accessible, speed)
    drive = amap.driving(query.origin, entry.dropoff) if coming else None
    if drive and separation_m(drive.polyline[-1], entry.dropoff) > entry.handoff_radius_m:
        raise HTTPException(422, "Driving route ends outside the verified drop-off area.")
    transfer = entry.transfer_s if coming else 0
    arrival = now + timedelta(seconds=(drive.duration_s if drive else 0) + transfer)
    handoff = Handoff(
        entry_id=entry.id,
        node_id=entry.node,
        floor_id=pack.nodes[entry.node].floor,
        transfer_s=transfer,
        indoor_start=arrival,
    )
    return Route(
        calculated_at=now,
        outdoor=drive,
        handoff=handoff,
        indoor=inside,
        movement_end=arrival + timedelta(seconds=inside.duration_s),
    )
