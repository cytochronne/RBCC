"""Translate the simulator's data into a versioned public graph and visible time table."""

import json
import sqlite3
from contextlib import closing
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "simulator" / "data"
AIRPORT = json.loads((DATA / "airport.json").read_text(encoding="utf8"))
CAT = json.loads((DATA / "catalog.json").read_text(encoding="utf8"))
STORY = json.loads((ROOT / "scenarios/demo_story.json").read_text(encoding="utf8"))
FAC = AIRPORT["facilities"]
NODES = AIRPORT["nodes"]
CONNECT = {c["connector_id"]: c for c in AIRPORT["connectors"]}


def seconds(t):
    parts = [int(x) for x in t.split(":")]
    return parts[0] * 3600 + parts[1] * 60 + sum(parts[2:])


def hhmm(t):
    return f"{t//3600:02d}:{t//60%60:02d}"


def calibrated():
    """Distribute measured corridor lengths over display edges at the reference pace."""
    pairs = {}
    scales = {}
    for e in AIRPORT["edges"]:
        a, b = e["from_node"], e["to_node"]
        pairs[a, b] = e
        if e["direction"] == "bidirectional":
            pairs[b, a] = e
    for corridor, metres in STORY["corridors"]:
        nodes = corridor.split()
        edges = [pairs[a, b] for a, b in zip(nodes, nodes[1:])]
        total = sum(e["distance_m"] for e in edges)
        pos = prev = 0
        for e in edges:
            pos += e["distance_m"]
            ticks = round(metres * pos / total / 0.8)
            scales[e["edge_id"]] = round((ticks - prev) * 0.8, 2)
            prev = ticks
    return scales


def graph(story):
    distances = calibrated() if story else {}
    out = []
    for e in AIRPORT["edges"]:
        if story and e["edge_id"] not in distances:
            continue
        c = CONNECT.get(e["connector_id"])
        kind = e["edge_type"]
        extra = round(60 * (c["nominal_wait_min"] + c["ride_time_min"])) if c else 0
        metres = distances.get(e["edge_id"], e["distance_m"])
        if kind in ("bus", "bridge"):
            metres, extra = 0, 480 if kind == "bus" else 180
        out.append(
            dict(
                id=e["edge_id"],
                src=e["from_node"],
                dst=e["to_node"],
                metres=metres,
                extra=extra,
                guard=e["facility_id"],
                kind=kind,
                both=e["direction"] == "bidirectional",
                condition=e["condition"],
                step_free=e["step_free"],
                points=e["polyline_m"],
            )
        )
    return out


GRAPHS = {"YG206": graph(True), "FL001": graph(False)}
original = CAT["flights"]["FL001"]
d = original["deadlines"]
FLIGHTS = {
    "YG206": STORY["flight"],
    "FL001": dict(
        id="FL001",
        destination=original["destination"],
        code="TYO",
        gate="G01",
        international=True,
        checkin=d["checkin_close"],
        bag=d["bag_close"],
        scan=d["boarding_close"],
        boarding_start=d["boarding_start"],
        departure=d["departure"],
        checkin_open=d["checkin_open"],
    ),
}
TABLE = {}
with closing(sqlite3.connect((DATA / "airport.sqlite").as_uri() + "?mode=ro", uri=True)) as db:
    for station, t, wait in db.execute(
        "SELECT facility_id,timestamp,mock_forecast_wait_min FROM facility_states "
        "WHERE scenario_id='NORMAL_DAY' AND mock_forecast_wait_min IS NOT NULL"
    ):
        TABLE.setdefault(station, {})[seconds(t)] = wait * 60


def visible_events(flight, scenario, as_of):
    for event in CAT["events"][scenario]:
        if seconds(event["published_at"]) > as_of:
            continue
        if event["target_id"] in CAT["flights"] and event["target_id"] != flight:
            continue
        yield event


def environment(flight, scenario, as_of, closed):
    # Never pass the director's all-day event list or realized waits to the solver.
    notices = [
        dict(
            station=e["target_id"],
            start=seconds(e["effective_at"]),
            end=seconds(e["until"]) if e["until"] else 86400,
            **e["payload"],
        )
        for e in visible_events(flight, scenario, as_of)
    ]
    facilities = {
        k: dict(f, opens=seconds(f["open_at"]), closes=seconds(f["close_at"]))
        for k, f in FAC.items()
    }
    return dict(
        edges=GRAPHS[flight],
        facilities=facilities,
        table=TABLE,
        notices=notices,
        peak=scenario == "PEAK_HOUR",
        closed=closed,
    )
