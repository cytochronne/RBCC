"""Single writer for a journey. Preview and simulated live clocks never share progress."""

import os

from algorithms.handoff import solve
from algorithms.routing import closed
from algorithms.replanning import checkpoint, completed
from algorithms.waiting import predict_wait, Missing, Blocked
from .airport import (
    AIRPORT,
    environment,
    FLIGHTS,
    CAT,
    FAC,
    LIFT_ID,
    GATES,
    ORIGINS,
    STOPS,
    seconds,
    hhmm,
    gate_at,
)
from .simulation import boundary, observation, note, publications
from .profile import Profile, edit_profile
from .protocol import visible_messages
from . import deepseek, movement, live, stops


def starting_gate(profile):
    return gate_at(profile["flight"], profile["scenario"], seconds(profile["start"]))


def routing_profile(s, p):
    # Only the route solver gets the private account constraint.
    return p | {"wheelchair": True, "step_free": True} if s.get("_access") else p


def calculate(s, p, *, at=None, lock=False, remaining=None, position=None):
    f = FLIGHTS[p["flight"]]
    flight = {k: seconds(v) if isinstance(v, str) and ":" in v else v for k, v in f.items()}
    flight["gate"] = starting_gate(p) if at is None else s["gate"]
    j = dict(
        pos=p["origin"],
        at_s=seconds(p["start"]),
        profile=routing_profile(s, p),
        flight=flight,
        done=[],
        prefix=[],
        history=[],
        mode=s["mode"],
        lane=s.get("lane"),
        locked={a["id"]: a for a in s["plan"]["activities"]} if lock else None,
        day=CAT["date"],
        timezone=AIRPORT["timezone"],
    )
    if at is not None:
        j.update(position or checkpoint(s["plan"], at, remaining))
        prior = {a["id"]: a for a in s["profile"]["activities"]}
        new = {a["id"]: a for a in p["activities"]}
        for key in j["done"] + ((j["partial"] or {}).get("activity_ids", [])):
            if key in prior and prior[key] != new.get(key):
                raise ValueError("You can only edit stops that have not started.")
    as_of = seconds(p["start"]) if at is None else at
    env = environment(p["flight"], p["scenario"], as_of, s["closed"])
    return solve(
        dict(
            journey_id=s["id"],
            revision=s["revision"],
            journey=j,
            airport=env,
            prediction={"method": "table", "as_of": as_of},
            source="airport_simulator",
            data_version=p["flight"] + "-" + p["scenario"] + "-" + CAT["version"],
        )
    )


def fresh(jid, revision=0, *, access=None, defaults=None):
    p = Profile(**(defaults or {})).model_dump()
    s = dict(
        _defaults=defaults or {},
        _access=os.getenv("RBCC_WHEELCHAIR") == "1" if access is None else access,
        id=jid,
        revision=revision,
        profile=p,
        mode="plan",
        gate=starting_gate(p),
        closed=[],
        now=seconds(p["start"]),
        messages=[],
        preview=None,
        proposal=None,
        reminder=False,
        reminded=[],
        done=[],
        boarded=False,
    )
    s["plan"] = calculate(s, p)
    return s


def install(s, profile):
    s.update(
        profile=profile,
        mode="plan",
        gate=starting_gate(profile),
        now=seconds(profile["start"]),
        preview=None,
        proposal=None,
        closed=[],
        done=[],
        boarded=False,
        reminder=False,
        reminded=[],
        alert="",
    )
    s.pop("original", None)
    s["plan"] = calculate(s, profile)


def restore(s):
    if s.get("original"):
        s["plan"] = s.pop("original")
    s.update(
        mode="plan",
        now=seconds(s["profile"]["start"]),
        preview=None,
        gate=starting_gate(s["profile"]),
    )


def plan_status(plan):
    if "SEARCH_LIMIT" in plan["reason_codes"] and not plan["steps"]:
        return "Search limit reached. Narrow your choices or specify an order."
    if plan["status"] == "blocked":
        if "NO_ROUTE" in plan["reason_codes"]:
            return "No route available. Check facility closures or ask airport staff for help."
        if "BUFFER_REQUIRED" in plan["reason_codes"]:
            return "Arrive earlier or reduce your required gate buffer."
        return "No route fits these conditions. Check stop order, opening hours and access."
    if plan["status"] == "needs_info":
        return "Check your arrival time and current location."
    if plan["status"] == "late":
        key = plan["first_late"]
        name = {"bag": "Bag drop", "checkin": "Check-in", "scan": "Gate scan"}[key]
        step = next(x for x in plan["steps"]
                    if x["task"] == key or (key == "bag" and x.get("includes_bag")))
        return (
            f"{name} would finish at {plan['times'][key]}, {round(-plan['margins_s'][key]/60,2):g} min late. "
            f"Arrival at {hhmm(step['arrival'])}, {step['wait']/60:g} min in line and {step['service']/60:g} min for service. "
            + ("Try an earlier arrival." if key != "scan" else "Please contact your airline.")
        )
    if plan["status"] == "boarded":
        return "You are on board. Have a great flight!"
    margin = plan["margins_s"]["scan"]
    return (
        f"Gate scan at {plan['times']['scan']} via {FAC[plan['security']]['name']}, with {margin//60} min to spare."
        + (" That falls short of your target buffer." if plan["status"] == "tight" else "")
    )


def activity_changes(old, new):
    before = {v["id"]: v for v in old["activities"]}
    after = {v["id"]: v for v in new["activities"]}
    changes = []
    for key, a in before.items():
        b = after.get(key)
        place = FAC[a["facility_id"]]["name"]
        if not b:
            changes.append(f"Skip the stop at {place}")
        elif a["facility_id"] != b["facility_id"]:
            changes.append(f"Move {place} to {b['facility_id']}")
        elif a["duration_s"] != b["duration_s"]:
            changes.append(f"Spend {b['duration_s']/60:g} min at {place}")
    return changes


def replan(s, reason, remaining=None, *, edited=False):
    now = s["now"]
    old = s["plan"]
    new = calculate(s, s["profile"], at=now, remaining=remaining)
    s["proposal"] = None
    s.pop("urgency", None)
    s.pop("live_trial", None)
    if new["status"] in ("blocked", "needs_info"):
        s["alert"] = reason + plan_status(new)
        s["failure"] = new
        note(s, s["alert"])
        return
    s["alert"] = ""
    s.pop("failure", None)
    s["plan"] = new
    changes = activity_changes(old, new)
    if not edited and changes and new["status"] in ("ok", "tight"):
        fixed = calculate(s | {"plan": old}, s["profile"], at=now, lock=True, remaining=remaining)
        if fixed["status"] in ("ok", "tight", "late"):
            s["plan"] = fixed
            s["proposal"] = new
            note(s, reason + "Suggested change · " + ", ".join(changes) + ". " + plan_status(new))
    if not s["proposal"]:
        note(s, reason + (", ".join(changes) + ". " if changes else "") + plan_status(new))
    s["change"] = {"from": old["plan_version"], "to": s["plan"]["plan_version"], "at": now}


def move_traveler(s, target):
    p = s["profile"]
    if s.get("missed"):
        options = movement.paths(s, routing_profile(s, p))
        if target not in options:
            raise ValueError("Choose a reachable point on your current floor.")
        s["now"] += options[target][0]
        s["missed"]["node"] = target
        return
    stops.finish(s)
    position = movement.relocate(s, routing_profile(s, p), target)
    plan = calculate(s, p, at=position["at_s"], position=position)
    if plan["status"] in ("blocked", "needs_info"):
        raise ValueError("No route from this point to your next stop.")
    s.update(now=position["at_s"], done=position["done"], plan=plan)
    live.refresh(s, target)


def start_live(s, start=None, after_counter=False):
    restore(s)
    if start is not None:
        install(s, edit_profile(s["profile"], {"start": start}))
    s["mode"] = "live"
    if after_counter:
        # Explicit simulation starting point, never inferred from being late.
        p, at = s["profile"], s["now"]
        if after_counter is not True or p["online"] or (p["bag"] and not p["counter_bag"]):
            raise ValueError("Choose staffed check-in with standard bags for this scenario.")
        desk = FLIGHTS[p["flight"]]["checkin_station"]
        history = [dict(task="checkin", label="Check-in accepted (demo)", dst=desk,
                        start=at, arrival=at, end=at, wait=0, move=0, service=0, stay=0,
                        deadline=None, activity_ids=[], sample=None, includes_bag=p["bag"])]
        s["done"] = completed(history)
        s["after_counter"] = True
        position = dict(pos=desk, at_s=at, history=history, done=s["done"],
                        prefix=[], active=None, partial=None)
        s["plan"] = calculate(s, p, at=at, position=position)
    if s["plan"]["status"] not in ("ok", "tight", "late"):
        raise ValueError("Choose a start time and route within operating hours.")
    updates = [
        e
        for _, e in publications(s["profile"], -1, s["now"])
        if e["payload"] and (not e["until"] or seconds(e["until"]) > s["now"])
    ]
    if updates:
        for e in updates:
            if e["event_type"] == "GATE_CHANGE":
                s["gate"] = e["payload"]["new_gate"]
        replan(s, "Airport update · " + ", ".join(e["title"] for e in updates) + ". ")


def progress(s, target, inject=None):
    plan = s["plan"]
    if s.get("missed"):
        if target < s["now"] or target > seconds(CAT["end"]) or inject:
            raise ValueError("Choose a later time within the simulation day.")
        s["now"] = target
        return
    if plan["status"] not in ("ok", "tight") and not (
        s["mode"] == "live" and plan["status"] == "late"
    ):
        raise ValueError("Adjust your plan before continuing.")
    if not plan["steps"]:
        raise ValueError("No active route.")
    start, end = plan["steps"][0]["start"], plan["steps"][-1]["end"]
    target = min(max(start, target), seconds(CAT["end"]) if s.get("stationary") else end)
    if s["mode"] == "preview":
        s["now"] = target
        return
    if s["mode"] != "live" or target < s["now"]:
        raise ValueError("Live guidance cannot go back in time.")
    if s.get("alert"):
        raise ValueError("Reopen the blocked route first.")
    if s["proposal"]:
        raise ValueError("Accept the change or keep your original plan.")
    if s["boarded"]:
        return
    if s.get("stationary"):
        # A previously safe forecast can expire while the traveler stands still.
        target = min([target] + [at for at, _, _ in live.deadlines(s) if at >= s["now"]])
        target, kind, message = boundary(s, target, inject)
        stops.delay(s, target)
        if kind == "gate":
            if any(e["task"] == "scan" and e["kind"] == "service" and e["start"] <= target
                   for e in plan["events"]):
                raise ValueError("The gate cannot change during the scan.")
            s["gate"] = message
            note(s, f"Gate changed to {message}.")
        elif kind == "notice":
            note(s, message)
        updated = calculate(s, s["profile"], at=target)
        if updated["status"] in ("blocked", "needs_info"):
            s["alert"] = plan_status(updated)
            s["failure"] = updated
        else:
            s["plan"] = updated
        return
    deadline = live.first_miss(s)
    if deadline:
        target = max(s["now"], min(target, deadline[0]))
    target, kind, message = boundary(s, target, inject)
    s["now"] = target
    if kind == "gate":
        if any(
            e["task"] == "scan" and e["kind"] == "service" and e["start"] <= target
            for e in plan["events"]
        ):
            raise ValueError("Your pass has already been scanned. The gate cannot change now.")
        previous, s["gate"] = s["gate"], message
        replan(s, f"Gate changed from {previous} to {message}. ")
    elif kind == "notice":
        replan(s, message + ". ")
    elif kind == "leave":
        s["reminded"].append(message["task"])
        # Completing a planned stay is routine unless we're at the last safe departure.
        if message["leave_by"] and seconds(message["leave_by"]) <= target + 60:
            s["reminder"] = True
            note(s, f"It’s {hhmm(target)}. Leave {message['label']} now and head to {message['next']}.")
    plan = s["plan"]
    s["done"] = completed([step for step in plan["steps"] if step["end"] <= target])
    if "board" in s["done"]:
        s["boarded"] = True
        note(s, "Boarding complete. Have a great flight!")


def apply_command(s, cmd, args):
    # Only the outer command advances the persistent revision.
    s["revision"] += 1
    if cmd == "reset":
        return fresh(s["id"], s["revision"], access=s.get("_access"), defaults=s.get("_defaults"))
    if cmd == "chat":
        from .agent import chat

        result = chat(s, args["text"])
    else:
        result = execute(s, cmd, args)
    live.refresh(result)
    return result


FIXED_LIVE = ("flight", "origin", "start", "scenario", "bag", "online", "counter_bag")


def planning_base(s):
    saved = s.get("live_trial")
    if saved and saved["at"] == s["now"] and saved["base"] == s["plan"]["plan_version"]:
        return saved["profile"]
    return s["preview"] or s["profile"]


def trial(s, changes, base=None):
    if s.get("missed"):
        raise ValueError("The deadline has passed. Contact the airline for rebooking.")
    profile = edit_profile(base or planning_base(s), changes)
    live = s["mode"] == "live"
    if live and any(profile[k] != s["profile"][k] for k in FIXED_LIVE):
        raise ValueError("Live previews can only change the remaining journey.")
    if s["boarded"]:
        raise ValueError("You have already boarded.")
    return profile, calculate(s, profile, at=s["now"] if live else None)


def show_trial(s, profile, plan):
    if s["mode"] == "live":
        s.pop("live_trial", None)
        if not s["proposal"] and not s.get("alert") and plan["status"] in ("ok", "tight"):
            s["live_trial"] = dict(
                profile=profile, plan=plan, at=s["now"], base=s["plan"]["plan_version"]
            )
    else:
        if not s["preview"]:
            s["original"] = s["plan"]
        s.update(
            mode="preview",
            preview=profile,
            now=seconds(profile["start"]),
            plan=plan,
            gate=starting_gate(profile),
        )


def confirm_progress(s, task, at):
    if s["mode"] != "live" or s["proposal"] or s.get("alert") or at != s["now"]:
        raise ValueError("Check your current progress and the time first.")
    if task in s["done"]:
        note(s, "This step is already complete.")
        return
    if task not in {step["task"] for step in s["plan"]["steps"]}:
        raise ValueError("This step is not in your itinerary.")
    current = observation(s["plan"], at)
    if not current or current["task"] != task or current["kind"] != "service":
        note(s, "Please verify your location and completed steps. Your progress is unchanged.")
        return
    replan(s, f"Confirmed {current['label']} at {hhmm(at)}. ", remaining=0)
    if not s.get("alert"):
        s["done"] = completed([step for step in s["plan"]["steps"] if step["end"] <= at])


def choose_lane(s, lane):
    lanes = {key for key, facility in FAC.items() if facility["type"] == "security"}
    if lane not in lanes | {"auto"} or "security" in s["done"]:
        raise ValueError("Choose an available checkpoint before screening.")
    event = stops.current(s)
    position = None
    if event and event["task"] == "security":
        if event["kind"] == "service":
            raise ValueError("Security screening has already started.")
        if (event["kind"] == "queue" or event.get("type") == "queue") and lane != s["plan"]["security"]:
            # Leave through the public entrance. The time already spent in line is lost.
            entrance = movement.missed_location(s)
            position = movement.relocate(s, routing_profile(s, s["profile"]), entrance)
            s["now"] = position["at_s"]
            if s.get("stationary"):
                s["stationary"]["node"] = entrance
    s["lane"] = None if lane == "auto" else lane
    plan = calculate(s, s["profile"], at=s["now"], position=position)
    if plan["status"] not in ("ok", "tight", "late"):
        raise ValueError("That lane is unavailable from here. Try automatic routing.")
    s.update(plan=plan, alert="")
    s.pop("failure", None)
    step = next(st for st in plan["steps"] if st["task"] == "security")
    note(s, f"{step['label']} selected. Estimated wait on arrival: {step['wait'] // 60} min.")


def execute(s, cmd, args):
    p = s["profile"]
    if cmd == "restart_live" and s["mode"] == "live":
        new = fresh(s["id"], s["revision"], access=s.get("_access"), defaults=s.get("_defaults"))
        new["profile"] = p
        start_live(new, args["start"], args.get("after_counter", False))
        return new
    if cmd == "jump" and s["mode"] == "live":
        target = seconds(edit_profile(p, {"start": args["time"]})["start"])
        if target <= s["now"]:
            raise ValueError("Choose a future time or restart Live.")
        while s["now"] < target and not (s["boarded"] or s.get("alert") or s["proposal"]):
            before = s["now"]
            progress(s, target)
            live.refresh(s)
            if s["now"] == before and not s.get("missed"):
                break
        return s
    if s.get("missed") and cmd not in ("move", "advance", "next_action"):
        raise ValueError("The deadline has passed. Restart Live to try a different time.")
    if s.get("missed") and cmd == "next_action":
        note(s, s["urgency"])
        return s
    if s["boarded"] and cmd != "next_action":
        raise ValueError("You have boarded. Reset to start a new trip.")
    if cmd == "decline" and s.get("live_trial"):
        s.pop("live_trial")
        note(s, "Preview dismissed. Continuing with the current plan.")
        return s
    if cmd == "move":
        move_traveler(s, args["node"])
        if args.get("stay") and not s.get("missed"):
            stops.begin(s, args["node"])
        return s
    if cmd in ("hold", "resume", "skip_meals", "leave_stop", "lane"):
        if s["mode"] != "live" or s["proposal"] or s.get("live_trial") or "scan" in s["done"]:
            raise ValueError("This action needs an active Live route.")
        if cmd == "hold":
            stops.begin(s)
        elif cmd == "resume":
            stops.finish(s)
        elif cmd == "lane":
            choose_lane(s, args["lane"])
        else:
            removed, position = stops.leave(s, cmd == "skip_meals")
            updated = edit_profile(p, {"remove_activities": removed})
            plan = calculate(s, updated, at=s["now"], position=position)
            if plan["status"] not in ("ok", "tight", "late"):
                raise ValueError(plan_status(plan))
            saved = plan["margins_s"]["scan"] - s["plan"]["margins_s"]["scan"]
            s.update(profile=updated, plan=plan, alert="")
            s.pop("failure", None)
            change = "Skipped food and coffee." if cmd == "skip_meals" else "Stop ended."
            gain = f" Saved {round(saved / 60, 1):g} min." if saved >= 6 else ""
            note(s, f"{change}{gain} Gate scan now expected at {plan['times']['scan']}.")
        return s
    if s.get("stationary") and cmd in ("next", "confirm", "observe"):
        raise ValueError("Resume walking before continuing.")
    if cmd not in ("next_action", "accept"):
        s.pop("live_trial", None)
    if cmd == "next_action":
        current = observation(s["plan"], s["now"])
        step = next((x for x in s["plan"]["steps"] if x["end"] > s["now"]), None)
        note(
            s,
            s.get("alert")
            or (
                "You have reached the end of this trip."
                if not current or not step
                else f"Next up is {step['label']} at {step['dst']}. Estimated completion at {hhmm(step['end'])}."
            ),
        )
    elif cmd == "plan":
        if s["mode"] == "live":
            raise ValueError("Live progress saved. Reset to start over.")
        restore(s)
        s["messages"] = []
    elif cmd in ("profile", "whatif", "delay"):
        if cmd == "delay":
            shift = int(args.get("minutes", 20))
            args = {"start": hhmm(seconds(p["start"]) + shift * 60)}
        new = edit_profile(planning_base(s) if cmd != "profile" else p, args)
        if cmd != "profile":
            new, plan = trial(s, new)
            show_trial(s, new, plan)
            prefix = (
                "Preview from your current location. "
                if s["mode"] == "live"
                else f"Arrival time in this preview is {new['start']}. "
            )
            note(s, prefix + plan_status(plan) + " Your original plan is unchanged.")
        elif s["mode"] == "live":
            if any(p[k] != new[k] for k in FIXED_LIVE):
                raise ValueError(
                    "Reset to change your arrival time. Only remaining steps can change during live guidance."
                )
            if s["boarded"] or s["proposal"]:
                raise ValueError("Finish the current action first.")
            trial(s, new)
            s["profile"] = new
            replan(s, "Recalculated from your location. ", edited=True)
        else:
            install(s, new)
            note(s, "Trip updated. " + plan_status(s["plan"]))
    elif cmd == "accept":
        candidate = s["proposal"] or (s["plan"] if s["preview"] else None)
        saved = s.get("live_trial")
        if not candidate and saved:
            if saved["at"] != s["now"] or saved["base"] != s["plan"]["plan_version"]:
                raise ValueError("Preview expired. Run it again.")
            candidate = saved["plan"]
        if not candidate or candidate["status"] not in ("ok", "tight"):
            raise ValueError("There is no available plan to accept.")
        if args.get("candidate_id", candidate["plan_version"]) != candidate["plan_version"]:
            raise ValueError("The suggested plan has changed.")
        s.pop("live_trial", None)
        if s["proposal"]:
            s["plan"] = s["proposal"]
            s["proposal"] = None
            note(s, "Changes accepted. " + plan_status(s["plan"]))
        elif s["preview"]:
            install(s, s["preview"])
            note(s, "Preview saved as your trip plan.")
        else:
            s.update(profile=saved["profile"], plan=candidate)
            note(s, "New route accepted. " + plan_status(candidate))
    elif cmd == "decline" and s["proposal"]:
        s["proposal"] = None
        note(s, "Keeping your plan. " + plan_status(s["plan"]))
    elif cmd in ("preview", "live"):
        if s["mode"] == "live":
            raise ValueError("Reset to start a new demo.")
        if cmd == "live":
            start_live(s, args.get("start"), args.get("after_counter", False))
            return s
        if s["plan"]["status"] not in ("ok", "tight"):
            raise ValueError("Choose a feasible plan first.")
        s.update(mode=cmd, now=seconds((s["preview"] or p)["start"]))
    elif cmd == "confirm":
        confirm_progress(s, args["task"], args.get("at", s["now"]))
    elif cmd in ("advance", "next", "gate"):
        if cmd == "gate" and s["mode"] != "live":
            start_live(s)
            if s["proposal"] or s.get("alert"):
                return s
        if cmd == "next":
            target = next((e["end"] for e in s["plan"]["steps"] if e["end"] > s["now"]), s["now"])
        elif cmd == "gate":
            target = s["now"]
        else:
            target = int(args["at"])
        gate = None
        if cmd == "gate":
            choices = [k for k in GATES if k != s["gate"] and k not in s["closed"]]
            gate = args.get("gate") or next(iter(choices), None)
            if gate not in choices:
                raise ValueError("Choose a different available gate.")
        progress(s, target, gate)
    elif cmd == "observe" and s["mode"] == "live" and not s["proposal"]:
        active = observation(s["plan"], s["now"])
        if not active or active["kind"] != "queue":
            raise ValueError("Report your remaining wait while in a queue.")
        remaining = int(args["minutes"])
        if not 0 <= remaining <= 120:
            raise ValueError("Enter a wait of 0 to 120 minutes.")
        replan(s, f"Updated wait to {remaining} min. ", remaining * 60)
    elif cmd == "closure" and s["mode"] == "live" and not s["proposal"]:
        station = LIFT_ID.get(args["station"], args["station"])
        if station not in FAC:
            raise ValueError("Unknown facility.")
        if station in s["closed"]:
            s["closed"].remove(station)
        else:
            s["closed"].append(station)
        label = FAC[station]["name"]
        if station in LIFT_ID:
            label += " " + station
        replan(s, label + (" closed. " if station in s["closed"] else " reopened. "))
    else:
        raise ValueError("This action is unavailable at this stage.")
    return s


def view(s):
    p = s["preview"] or s["profile"]
    t = s["now"]
    env = environment(
        p["flight"], p["scenario"], t if s["mode"] == "live" else seconds(p["start"]), s["closed"]
    )
    waits = {}
    for k, f in FAC.items():
        if f["has_queue"]:
            try:
                waits[k] = predict_wait(env, k, t) // 60
            except (Blocked, Missing):
                waits[k] = None
    public = {
        k: v for k, v in s.items()
        if not k.startswith("_") and k not in ("original", "failure", "discussion", "live_trial")
    }
    if s["mode"] == "live":
        public["live_nodes"] = list(movement.paths(s, routing_profile(s, p)))
        public["timing"] = live.timing(s)
    public["messages"] = visible_messages(s["messages"])
    if s.get("live_trial"):
        public["live_candidate"] = s["live_trial"]["plan"]
    public["unavailable"] = [
        k
        for k, f in env["facilities"].items()
        if not f["opens"] <= t < f["closes"] or closed(env, k, t)
    ]
    public["active"] = None if s.get("missed") else observation(s["plan"], t)
    settings = deepseek.config()
    public["provider"] = (
        ("DeepSeek" if settings[0] == deepseek.ENDPOINT else "LLM") if settings else None
    )
    public["status"] = "boarded" if s["boarded"] else s.get("failure", s["plan"])["status"]
    if s.get("missed"):
        public["status"] = "missed"
    if s.get("failure"):
        public["plan"] = s["failure"]
    return dict(
        **public,
        flight=FLIGHTS[p["flight"]] | {"gate": s["gate"]},
        waits=waits,
        date=CAT["date"],
        catalog=dict(
            flights=FLIGHTS,
            origins=ORIGINS,
            gates=list(GATES),
            stops=list(STOPS),
            scenarios=CAT["scenarios"],
            start=CAT["start"],
            end=CAT["end"],
            terminal=AIRPORT["terminal"],
            airport=AIRPORT["name"],
        ),
    )
