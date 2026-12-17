"""Adapt one simulator map, flight catalogue and forecast snapshot for UI and PAJP."""

import json
import sqlite3
from contextlib import closing
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "simulator" / "data"
AIRPORT = json.loads((DATA / "airport.json").read_text(encoding="utf8"))
CAT = json.loads((DATA / "catalog.json").read_text(encoding="utf8"))
LABELS = json.loads(Path(__file__).with_name("labels.en.json").read_text(encoding="utf8"))


def english(text):
    if text.endswith("，请按区域标识使用。"):
        return "Follow the signs in this area."
    if text.endswith("排队区") and text[:-3] in LABELS:
        return LABELS[text[:-3]] + " queue"
    code, _, name = text.partition(" ")
    suffix = {
        "候机区": "lounge",
        "已登机": "on board",
        "廊桥": "jet bridge",
        "检票": "gate scan",
        "摆渡车站": "shuttle stop",
    }
    return code + " " + suffix[name] if name in suffix else LABELS.get(text, text)


# Only localize the product's in-memory copy. The simulator owns IDs, geometry and times.
AIRPORT["name"] = english(AIRPORT["name"])
for item in [
    *AIRPORT["floors"],
    *AIRPORT["zones"],
    *AIRPORT["nodes"].values(),
    *AIRPORT["facilities"].values(),
]:
    for field in ("name", "description", "eligibility"):
        if field in item:
            item[field] = english(item[field])
CAT["scenarios"] = {k: english(v) for k, v in CAT["scenarios"].items()}
for events in CAT["events"].values():
    for event in events:
        event["title"] = english(event["title"])

FAC = AIRPORT["facilities"]
NODES = AIRPORT["nodes"]
CONNECT = {c["connector_id"]: c for c in AIRPORT["connectors"]}
# A lift has a separate map marker at each landing, but one operating state.
LIFT_ID = {
    node: c["from_node"]
    for c in CONNECT.values()
    if c["type"] == "elevator"
    for node in (c["from_node"], c["to_node"])
}
for node, lift in LIFT_ID.items():
    if node in FAC:
        FAC[node]["lift_id"] = lift
ACCESS = {z["zone_id"]: z["access"] for z in AIRPORT["zones"]}


def seconds(t):
    parts = [int(x) for x in t.split(":")]
    return parts[0] * 3600 + parts[1] * 60 + sum(parts[2:])


def hhmm(t):
    return f"{t//3600:02d}:{t//60%60:02d}"


def wheelchair_edge(edge, connector):
    """Fail closed on ambiguous floor changes, even if a path is marked step-free."""
    src, dst = edge["from_node"], edge["to_node"]
    if not edge["step_free"] or edge["edge_type"] in ("stairs", "escalator"):
        return False
    if any(k in FAC and not FAC[k].get("step_free") for k in (src, dst, edge["facility_id"])):
        return False
    if NODES[src]["floor_id"] == NODES[dst]["floor_id"] and edge["edge_type"] != "elevator":
        return True
    return bool(
        connector
        and connector["type"] == edge["edge_type"] == "elevator"
        and connector.get("accessible") is True
        and {src, dst} == {connector["from_node"], connector["to_node"]}
        and all(FAC.get(k, {}).get("type") == "elevator" for k in (src, dst))
    )


def graph():
    for e in AIRPORT["edges"]:
        if e["status"] != "open":
            continue
        c = CONNECT.get(e["connector_id"])
        kind = e["edge_type"]
        # Same transport semantics as simulator/web/model.js.
        extra = round(60 * (c["nominal_wait_min"] + c["ride_time_min"])) if c else 0
        ride = {"bus": 480, "bridge": 180}.get(kind)
        yield dict(
            id=e["edge_id"],
            src=e["from_node"],
            dst=e["to_node"],
            metres=0 if ride else e["distance_m"],
            extra=ride or extra,
            guard=e["facility_id"],
            kind=kind,
            both=e["direction"] == "bidirectional",
            condition=e["condition"],
            step_free=e["step_free"],
            wheelchair=wheelchair_edge(e, c),
        )


EDGES = list(graph())
for edge in EDGES:
    if edge["kind"] == "elevator" and edge["wheelchair"]:
        for node in (edge["src"], edge["dst"]):
            FAC[node]["wheelchair_lift"] = True
GATES = {e["guard"]: e["dst"] for e in EDGES if e["kind"] in ("bus", "bridge")}
ORIGINS = [
    k
    for k, f in FAC.items()
    if f["type"] in ("train", "car", "park", "exit") and ACCESS[f["zone_id"]] == "public"
]
# Service points can be visited. Transit nodes and mandatory control points cannot
# be inserted as activities, which would bypass a required procedure.
STOPS = {
    k: f
    for k, f in FAC.items()
    if f["type"]
    not in {
        "train",
        "car",
        "park",
        "exit",
        "walk",
        "elevator",
        "stairs",
        "escalator",
        "security",
        "passport",
        "gate",
        "bag",
        "checkin",
        "kiosk",
    }
}
TYPES = sorted({f["type"] for f in STOPS.values()})


def flight_info(row):
    d = row["deadlines"]
    return dict(
        id=row["flight_id"],
        number=row["flight_number"],
        airline=english(row["airline"]),
        destination=english(row["destination"]),
        gate=row["initial_gate"],
        international=row["flight_type"] == "international",
        process=CAT["processes"][row["flight_type"]],
        checkin_station=row["checkin_counter_group"],
        bag_station=row["baggage_drop_group"],
        requires_security=row["security_required"],
        requires_border=row["immigration_required"],
        checkin_open=d["checkin_open"],
        checkin=d["checkin_close"],
        bag=d["bag_close"],
        scan=d["boarding_close"],
        boarding_start=d["boarding_start"],
        departure=d["departure"],
    )


FLIGHTS = {k: flight_info(v) for k, v in CAT["flights"].items()}
FLIGHT_IDS = {f["number"]: k for k, f in FLIGHTS.items()} | {k: k for k in FLIGHTS}
DEFAULT_FLIGHT = next(iter(FLIGHTS))
DEFAULT_START = hhmm(
    max(seconds(CAT["start"]), seconds(FLIGHTS[DEFAULT_FLIGHT]["departure"]) - 150 * 60)
)
FACILITIES = {
    k: dict(
        f, opens=seconds(f["open_at"]), closes=seconds(f["close_at"]), access=ACCESS[f["zone_id"]]
    )
    for k, f in FAC.items()
}

# Read only the forecast column. No realized queue or future event is given to PAJP.
FORECASTS = {key: {} for key in CAT["scenarios"]}
with closing(sqlite3.connect((DATA / "airport.sqlite").as_uri() + "?mode=ro", uri=True)) as db:
    for scene, station, t, wait in db.execute(
        "SELECT scenario_id,facility_id,timestamp,mock_forecast_wait_min FROM facility_states "
        "WHERE mock_forecast_wait_min IS NOT NULL"
    ):
        FORECASTS[scene].setdefault(station, {})[seconds(t)] = wait * 60


def visible_events(flight, scenario, as_of):
    for event in CAT["events"][scenario]:
        if seconds(event["published_at"]) > as_of:
            continue
        if event["target_id"] in FLIGHTS and event["target_id"] != flight:
            continue
        yield event


def gate_at(flight, scenario, as_of):
    gate = FLIGHTS[flight]["gate"]
    for e in visible_events(flight, scenario, as_of):
        if (
            e["event_type"] == "GATE_CHANGE"
            and seconds(e["effective_at"]) <= as_of
            and (not e["until"] or seconds(e["until"]) > as_of)
        ):
            gate = e["payload"]["new_gate"]
    return gate


def environment(flight, scenario, as_of, closed):
    notices = [
        dict(
            station=LIFT_ID.get(e["target_id"], e["target_id"]),
            start=seconds(e["effective_at"]),
            end=seconds(e["until"]) if e["until"] else 86400,
            **e["payload"],
        )
        for e in visible_events(flight, scenario, as_of)
    ]
    # Mask future disruptions using the event-free curve. Peak forecasts already
    # include the simulator's surge estimate once an announcement is visible.
    table = FORECASTS[scenario].copy()
    for e in CAT["events"][scenario]:
        k = e["target_id"]
        if (
            seconds(e["published_at"]) <= as_of
            or k not in FORECASTS["NORMAL_DAY"]
            or not e["payload"]
        ):
            continue
        table[k] = table.get(k, {}).copy()
        start = seconds(e["effective_at"])
        until = seconds(e["until"]) if e["until"] else 86400
        for t, v in FORECASTS["NORMAL_DAY"][k].items():
            if start <= t < until:
                table[k][t] = round(v / 60 * 1.35) * 60 if scenario == "PEAK_HOUR" else v
    return dict(
        edges=EDGES,
        facilities=FACILITIES,
        gates=GATES,
        stops=STOPS,
        table=table,
        step_s=CAT["step_min"] * 60,
        notices=notices,
        closed=[LIFT_ID.get(station, station) for station in closed],
        lift_ids=LIFT_ID,
    )
