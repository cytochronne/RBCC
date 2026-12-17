"""A4. Evaluate complete candidates, including every movement and service."""

from .tasks import tasks
from .waiting import predict_wait, Missing
from .routing import Blocked, closed


def stamp(t):
    hh, remainder = divmod(t, 3600)
    mm, ss = divmod(remainder, 60)
    return f"{hh:02d}:{mm:02d}" + (f":{ss:02d}" if ss else "")


def evaluate(j, router, security, coffee):
    flight, p, env = j["flight"], j["profile"], router.env
    t, node = j["at_s"], j["pos"]
    events, steps, predictions = list(j["prefix"]), list(j["history"]), []
    margins = {}
    elapsed = j.get("rest_elapsed", 0)
    keep = max(coffee * 60, p["rest"] * 60, elapsed)
    if "sit" in j["done"]:
        keep = elapsed

    def emit(kind, dt, destination, **details):
        nonlocal t, node
        events.append(
            dict(
                kind=kind,
                task=task,
                src=node,
                dst=destination,
                start=t,
                end=t + dt,
                duration_s=dt,
                label=label,
                **details,
            )
        )
        node = destination
        t += dt

    for spec in tasks(j, security, coffee):
        task, dst, label = spec["task"], spec["dst"], spec["label"]
        if task in j["done"]:
            continue
        # Preserve the original start and already walked part of a split leg.
        start = steps[-1]["end"] if steps else (events[0]["start"] if events else t)
        for edge in router.path(node, dst, t):
            emit(
                "move",
                edge["duration_s"],
                edge["dst"],
                edge_id=edge["edge_id"],
                metres=edge["metres"],
                type=edge["type"],
            )
        arrive = t
        opening = 0
        wait = service = 0
        if task == "sit":
            if closed(env, dst, t) and not elapsed:
                raise Blocked(dst)
            arrive -= elapsed
            service = keep - elapsed
            if service:
                emit("rest", service, node)
        elif task != "board":
            f = env["facilities"][dst]
            opening = f["opens"]
            if task in ("checkin", "bag"):
                opening = max(opening, flight["checkin_open"])
            if task == "scan":
                opening = max(opening, flight["boarding_start"])
            if t < opening:
                emit("opening", opening - t, node)
            if t >= f["closes"] or closed(env, dst, t):
                raise Blocked(dst)
            if task == "wc":
                service = 180
            elif task != "buy" or coffee:
                wait = predict_wait(env, dst, t)
                if f["has_queue"]:
                    predictions.append(
                        dict(
                            station_id=dst,
                            arrival_at=stamp(t),
                            sample=stamp(t // 300 * 300),
                            wait_s=wait,
                            method="table",
                            source="peak_adjusted" if env["peak"] else "baseline",
                            fallback=None,
                        )
                    )
                service = f["processing_min"] * 60
            if wait:
                emit("queue", wait, node)
            if service:
                emit("service", service, node)
        steps.append(
            dict(
                **spec,
                start=start,
                arrival=arrive,
                end=t,
                wait=wait,
                service=keep if task == "sit" else service,
                move=arrive - start,
            )
        )
    times = {s["task"]: s["end"] for s in steps}
    for key in ("checkin", "bag", "scan"):
        if key in times:
            margins[key] = flight[key] - times[key]
    late = [k for k, v in margins.items() if v < 0]
    deficit = max(0, p["buffer"] * 60 - margins["scan"])
    status = "late" if late else "tight" if deficit else "ok"
    walk = sum(e.get("metres", 0) for e in events)
    delay = sum(e["duration_s"] for e in events if e["kind"] == "queue")
    cost = {"walk": walk, "wait": delay, "time": t}[p["prefer"]]
    rank = (len(late), sum(-margins[k] for k in late), deficit, -keep, -coffee, cost, t, security)
    if deficit and p.get("strict_buffer") and not late:
        status = "blocked"
    return dict(
        status=status,
        security=security,
        times={k: stamp(v) for k, v in times.items()},
        margins_s=margins,
        meets_buffer=not deficit,
        buffer_gap_s=deficit,
        coffee_s=keep,
        walk_m=round(walk, 2),
        wait_s=delay,
        steps=steps,
        events=events,
        prediction_details=predictions,
        rank=rank,
        first_late=next(iter(late), None),
    )


def latest_departure(j, router, best):
    """Try the last second in each eligible gate queue slot and replay the final leg."""
    steps = best["steps"]
    if len(steps) < 3 or steps[-3]["task"] != "sit" or "sit" in j["done"]:
        return None
    pause, scan = steps[-3:-1]
    gate = scan["dst"]
    flight = j["flight"]
    f = router.env["facilities"][gate]
    opening = max(flight["boarding_start"], f["opens"])
    latest = flight["scan"] - j["profile"]["buffer"] * 60 - scan["service"]
    sample = min(latest, f["closes"] - 1)
    while sample >= opening:
        try:
            wait = predict_wait(router.env, gate, sample)
            arrival = min(sample, latest - wait)
            leave = arrival - scan["move"]
            if arrival >= max(opening, sample // 300 * 300):
                path = router.path(pause["dst"], gate, leave)
                actual = leave + sum(e["duration_s"] for e in path)
                if actual == arrival and actual + predict_wait(router.env, gate, actual) <= latest:
                    return stamp(leave)
        except (Blocked, Missing):
            pass
        sample = sample // 300 * 300 - 1
    return None


def optimize(j, router):
    candidates, missing, blocked = [], [], []
    options = j.get("eligible", ["A", "B"])
    if "security" in j["done"]:
        options = [j["security"]]
    p = j["profile"]
    minimum = min(p["coffee"], p["rest"])
    stays = sorted({0, *range(minimum, p["coffee"] + 1)})
    if "sit" in j["done"] or j.get("lock_coffee"):
        stays = [p["coffee"]]
    for sec in options:
        for minutes in stays:
            try:
                candidates.append(evaluate(j, router, sec, minutes))
            except Blocked as exc:
                blocked.append(str(exc))
            except Missing as exc:
                missing.append(str(exc))
    if not candidates:
        return dict(
            status="needs_info" if missing else "blocked",
            reason_codes=sorted(set(missing or blocked)),
            events=[],
            steps=[],
            alternatives=[],
        )
    candidates.sort(key=lambda c: c["rank"])
    best = candidates[0]
    best.pop("rank")
    best["leave_by"] = latest_departure(j, router, best)
    choices = []
    for sec in options:
        c = next((c for c in candidates if c["security"] == sec), None)
        if c:
            s = next((s for s in c["steps"] if s["task"] == "security"), None)
            if s:
                choices.append(
                    dict(
                        security=sec,
                        wait=s["wait"],
                        move=s["move"],
                        end=s["end"],
                        status=c["status"],
                        coffee_s=c["coffee_s"],
                        margins_s=c["margins_s"],
                    )
                )
    best["alternatives"] = choices
    best["reason_codes"] = [best["status"].upper()]
    if best["status"] == "blocked":
        best["reason_codes"].append("BUFFER_REQUIRED")
    if p["step_free"]:
        best["reason_codes"].append("STEP_FREE")
    if best["coffee_s"] < p["coffee"] * 60:
        best["reason_codes"].append("SHORTER_BREAK")
    return best
