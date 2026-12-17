"""A5. Preserve the completed prefix when replanning from a simulated observation."""


def checkpoint(plan, now, remaining_s=None):
    # An observed transfer or a service with a confirmed end remains committed.
    events = plan["events"]
    prefix = [e for e in events if e["end"] <= now]
    current = next((e for e in events if e["start"] <= now < e["end"]), None)
    cut = now
    if current and current["kind"] in ("rest", "opening"):
        prefix.append(dict(current, end=now, duration_s=now - current["start"]))
    elif current and (current["kind"] in ("queue", "service") or current["start"] < now):
        cut = current["end"]
        if current["kind"] == "queue":
            cut = next(s["end"] for s in plan["steps"] if s["task"] == current["task"])
        prefix = [e for e in events if e["end"] <= cut]
    history = [s for s in plan["steps"] if s["end"] <= cut]
    active = None
    if current and current["kind"] in ("queue", "service"):
        left = current["end"] - now if remaining_s is None else remaining_s
        active = dict(task=current["task"], kind=current["kind"], remaining_s=left)
        delta = left - (current["end"] - now)
        if delta:
            # Shift the end of the observed segment and the locked service, once.
            for i, segment in enumerate(prefix):
                if segment is current:
                    prefix[i] = dict(
                        segment,
                        end=segment["end"] + delta,
                        duration_s=segment["duration_s"] + delta,
                    )
                elif segment["start"] >= current["end"]:
                    prefix[i] = dict(
                        segment, start=segment["start"] + delta, end=segment["end"] + delta
                    )
            step = history[-1]
            field = "wait" if current["kind"] == "queue" else "service"
            history[-1] = dict(step, end=cut + delta, **{field: step[field] + delta})
            cut += delta
    return dict(
        prefix=prefix,
        history=history,
        at_s=cut,
        pos=prefix[-1]["dst"] if prefix else events[0]["src"],
        active=active,
        done=[s["task"] for s in history],
        security=plan["security"],
        rest_elapsed=sum(e["duration_s"] for e in prefix if e["kind"] == "rest"),
    )
