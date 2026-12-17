"""Single public solver entry point. No storage, networking or user interface."""

import hashlib
import json
from .optimizer import optimize, stamp
from .routing import Router
from .waiting import Missing
from .routing import Blocked


def solve(request_data):
    req = request_data
    j = dict(req["journey"])
    for key in ("done", "history", "prefix"):
        j.setdefault(key, [])
    meta = {k: req[k] for k in ("journey_id", "revision", "data_version")}
    meta["prediction_method"] = "table"
    meta["as_of"] = req.get("prediction", {}).get("as_of", j.get("at_s"))
    meta["risk_policy"] = "off"
    meta["deadlines"] = {
        task: stamp(j["flight"][task])
        for task in ("checkin", "bag", "scan")
        if task in j.get("flight", {})
    }
    meta["source"] = req.get("source", "fixture")
    meta["date"] = j.get("day")
    meta["timezone"] = j.get("timezone")
    try:
        if not j.get("pos") or not j["profile"].get("speed") or j["profile"]["speed"] <= 0:
            raise Missing("position_or_speed")
        if j["pos"] not in {
            v for edge in req["airport"]["edges"] for v in (edge["src"], edge["dst"])
        }:
            raise Missing("unknown_position")
        if j.get("active") and j["active"].get("remaining_s") is None:
            raise Missing("remaining_time")
        if j.get("active") and j["active"].get("task") not in j["done"] and not j.get("partial"):
            raise Missing("unconfirmed_progress")
        if "board" in j["done"] and j["mode"] == "live":
            result = dict(status="boarded", events=j["prefix"], steps=j["history"])
        else:
            result = optimize(j, Router(req["airport"], j["profile"], j["flight"]))
    except (Missing, Blocked) as exc:
        result = dict(
            status="blocked" if isinstance(exc, Blocked) else "needs_info",
            reason_codes=[str(exc)],
            events=[],
            steps=[],
            alternatives=[],
        )
    result.update(meta)
    for key, default in dict(
        times={},
        margins_s={},
        activities=[],
        excluded_activities=[],
        reason_codes=[],
        prediction_details=[],
        alternatives=[],
        walk_m=0,
    ).items():
        result.setdefault(key, default)
    result["next_action"] = next(
        ({k: s[k] for k in ("task", "dst")} for s in result["steps"] if s["task"] not in j["done"]),
        None,
    )
    if result["status"] in ("blocked", "needs_info", "late"):
        result["next_action"] = None
    if result["status"] == "blocked" and "NO_ROUTE" not in result["reason_codes"] and any(
        c["reason"] == "NO_ROUTE" for c in result.get("conflicts", [])
    ):
        result["reason_codes"].append("NO_ROUTE")
    result["plan_version"] = hashlib.sha256(
        json.dumps([result, {k: v for k, v in j["profile"].items() if k != "wheelchair"}],
                   sort_keys=True).encode()
    ).hexdigest()[:16]
    return result
