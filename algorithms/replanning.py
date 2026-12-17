"""A5. Preserve finished work and split an active stay at the observed time."""


def completed(steps):
    done = []
    for step in steps:
        done.extend(step["activity_ids"] or [step["task"]])
        if step.get("includes_bag"):
            done.append("bag")
    return done


def checkpoint(plan, now, remaining_s=None):
    events = plan["events"]
    current = next((e for e in events if e["start"] <= now < e["end"]), None)
    cut = now
    partial = active = None
    if current:
        kind = current["kind"]
        task = current["task"]
        step = next(s for s in plan["steps"] if s["task"] == task)
        if kind == "move" and current["start"] < now:
            cut = current["end"]
        if kind in ("queue", "service"):
            cut = step["end"] - step["stay"]
        if kind == "stay" or (kind in ("queue", "service") and step["stay"]):
            partial = dict(step, stay=max(0, cut - (step["end"] - step["stay"])))
    prefix = [e for e in events if e["end"] <= cut]
    if current and kind in ("stay", "opening") and current["start"] < now:
        prefix.append(dict(current, end=now, duration_s=now - current["start"]))
    history = [s for s in plan["steps"] if s["end"] <= cut]
    if current and kind in ("queue", "service"):
        left = current["end"] - now if remaining_s is None else remaining_s
        active = dict(task=task, kind=kind, remaining_s=left)
        delta = left - (current["end"] - now)
        if delta:
            for i, e in enumerate(prefix):
                if e is current:
                    prefix[i] = dict(e, end=e["end"] + delta, duration_s=e["duration_s"] + delta)
                elif e["start"] >= current["end"]:
                    prefix[i] = dict(e, start=e["start"] + delta, end=e["end"] + delta)
            key = "wait" if kind == "queue" else "service"
            if partial:
                partial[key] += delta
            else:
                history[-1] = dict(step, end=cut + delta, **{key: step[key] + delta})
            cut += delta
    return dict(
        prefix=prefix,
        history=history,
        at_s=cut,
        pos=prefix[-1]["dst"] if prefix else events[0]["src"],
        active=active,
        done=completed(history),
        partial=partial,
    )
