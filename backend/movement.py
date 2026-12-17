"""Manual movement on the reachable part of the current floor in Live."""

from heapq import heappop, heappush

from algorithms.replanning import completed
from algorithms.routing import Router, closed
from .airport import FLIGHTS, NODES, environment
from .simulation import publications


def queue_entries(state, task, exited):
    """Reverse only the approach to the unfinished checkpoint, never its exit."""
    back = {}
    for e in state["plan"]["events"]:
        if e["end"] > state["now"]:
            break
        if e["task"] == task and e.get("type") in (
            "service", "queue", "immigration", "boarding"
        ) and e["src"] not in exited:
            back[e["dst"]] = e
    return back


def missed_location(state):
    now = state["now"]
    plan = state["plan"]
    active = next((e for e in plan["events"] if e["start"] <= now < e["end"]), None)
    if not active:
        return state["profile"]["origin"]
    exited = {step["dst"] for step in plan["steps"] if step["end"] <= now}
    back = queue_entries(state, active["task"], exited)
    node = active["src"]
    while node in back:
        node = back.pop(node)["src"]
    return node


def paths(state, profile):
    """Return snap targets and (extra seconds, metres) without doing any procedure."""
    if (state["mode"] != "live" or state["boarded"] or state.get("alert")
            or state["proposal"] or state.get("live_trial") or "scan" in state["done"]):
        return {}
    now = state["now"]
    plan = state["plan"]
    active = next((e for e in plan["events"] if e["start"] <= now < e["end"]), None)
    if state.get("missed"):
        active = dict(src=state["missed"]["node"], task="missed", kind="idle", start=now, duration_s=1)
    if not active or active.get("type") in ("elevator", "escalator", "stairs", "bus", "bridge"):
        return {}
    flight = FLIGHTS[profile["flight"]] | {"gate": state["gate"]}
    env = environment(profile["flight"], profile["scenario"], now, state["closed"])
    router = Router(env, profile, flight)
    origin = active["src"]
    floor = NODES[origin]["floor_id"]
    # Only actual completions open exits, even when the clock keeps moving
    # after a miss or starts at an already accepted late check-in desk.
    exited = {step["dst"] for step in plan["steps"] if step["task"] in state["done"]}
    back = queue_entries(state, active["task"], exited)

    elapsed = now - active["start"] if active["kind"] == "move" else 0
    distance = active.get("metres", 0) * elapsed / active["duration_s"]
    # Start in the middle of a corridor, accounting for either direction.
    heap = [(elapsed, distance, origin)]
    if elapsed and active["type"] in ("corridor", "domestic_exit"):
        heap.append((active["end"] - now, active["metres"] - distance, active["dst"]))
        heap.sort()
    seen, options = set(), {}
    while heap:
        dt, metres, u = heappop(heap)
        if u in seen or NODES[u]["floor_id"] != floor:
            continue
        seen.add(u)
        if u in back:
            e = back[u]
            heappush(heap, (dt + e["duration_s"], metres + e["metres"], e["src"]))
            continue
        facility = env["facilities"].get(u)
        if NODES[u]["node_type"] not in (
            "security", "passport", "checkin", "bag", "gate", "queue", "screening", "aircraft"
        ) and (not facility or (
            facility["opens"] <= now + dt < facility["closes"] and not closed(env, u, now + dt)
        )):
            options[u] = (dt, metres)
        for v, duration, edge in router.adj[u]:
            if edge["kind"] not in ("corridor", "domestic_exit") and not (
                u in exited and u == edge["guard"] and edge["kind"] in ("service", "security", "immigration")
            ):
                continue
            if edge["guard"] and closed(env, edge["guard"], now + dt):
                continue
            if v not in seen:
                heappush(heap, (dt + duration, metres + edge["metres"], v))
    return options


def relocate(state, profile, target):
    """Split the current leg, preserving real progress and accounting for walking time."""
    options = paths(state, profile)
    if target not in options:
        raise ValueError("Choose a reachable point on your current floor.")
    dt, metres = options[target]
    now, plan = state["now"], state["plan"]
    history = [step for step in plan["steps"] if step["end"] <= now]
    prefix = [e for e in plan["events"] if e["end"] <= now]
    current = next(e for e in plan["events"] if e["start"] <= now < e["end"])
    elapsed = now - current["start"]
    if current["kind"] == "stay":
        step = next(x for x in plan["steps"] if x["task"] == current["task"])
        spent = now - (step["end"] - step["stay"])
        history.append(dict(step, end=now, stay=spent, durations={
            k: min(spent, d) for k, d in step["durations"].items()
        }))
    if elapsed and current["kind"] != "move":
        prefix.append(dict(current, duration_s=elapsed, end=now))
    start = current["start"] if current["kind"] == "move" else now
    if start < now:
        metres += current["metres"] * elapsed / current["duration_s"]
    end = now + dt
    if end > start:
        # A past observation, never a pending service or a line across the map.
        prefix.append(dict(kind="move", task="detour", label="Walk", type="detour",
                           src=current["src"], dst=target, start=start, end=end,
                           duration_s=end - start, metres=round(metres, 2)))
    for _, event in publications(profile, now, end):
        if event["event_type"] == "GATE_CHANGE" and state["gate"] == event["payload"]["old_gate"]:
            state["gate"] = event["payload"]["new_gate"]
    return dict(pos=target, at_s=end, prefix=prefix, history=history, done=completed(history),
                active=None, partial=None)
