"""Airport and journey operations exposed to the language model."""

from copy import deepcopy

from algorithms.optimizer import stamp
from algorithms.routing import closed
from algorithms.waiting import Missing, predict_wait
from .. import knowledge
from ..airport import (
    CAT,
    FAC,
    FLIGHTS,
    FLIGHT_IDS,
    GATES,
    NODES,
    STOPS,
    ACCESS,
    environment,
    hhmm,
    seconds,
    gate_at,
)
from ..journey import execute, planning_base, show_trial, starting_gate, trial
from ..profile import Profile
from ..simulation import observation

FLIGHT = {"type": "string", "enum": list(FLIGHT_IDS)}
STRING = {"type": "string"}


def change_schema():
    schema = Profile.model_json_schema()

    def inline(value):
        if isinstance(value, list):
            return [inline(item) for item in value]
        if not isinstance(value, dict):
            return value
        if "$ref" in value:
            return inline(schema["$defs"][value["$ref"].split("/")[-1]])
        return {k: inline(v) for k, v in value.items() if k not in ("default", "title", "$defs")}

    result = inline(schema)
    fields = result["properties"]
    activity = fields["activities"]["items"]["properties"]
    activity["after"][
        "description"
    ] = "Only explicitly required predecessors. Other tasks can intervene."
    activity["before"][
        "description"
    ] = "Only explicitly required successors. Omit if the traveler only said after."
    fields["upsert_activities"] = dict(
        type="array", items=fields["activities"]["items"] | {"required": ["id"]}
    )
    fields["remove_activities"] = dict(type="array", items=STRING)
    return result


CHANGES = change_schema()
# Schema for the model and a short activity label for the UI.
REGISTRY = {
    "get_journey_context": (
        "Read the saved trip, current plan, live progress and pending candidate.",
        {},
        [],
        "summary",
    ),
    "list_flights": ("List flights, destinations and departures.", {}, [], "summary"),
    "get_flight_info": (
        "Get flight and procedure details. Defaults to the current flight.",
        {"flight": FLIGHT},
        [],
        "summary",
    ),
    "get_facility_info": (
        "List facilities, optionally filtered by type. Pass station to see its location, opening status, description and estimated wait in seconds.",
        {"station": STRING, "type": STRING},
        [],
        "ask",
    ),
    "search_airport_policy": (
        "Search simulated airport guides using the target flight or flight type. Translate excerpts into English for the traveler.",
        {
            "query": STRING,
            "flight": FLIGHT,
            "flight_type": {"type": "string", "enum": ["domestic", "international"]},
        },
        ["query"],
        "ask",
    ),
    "simulate_plan": (
        "Preview changes. Default base is the current usable plan. Use formal for the saved trip. On failure inspect planning_feedback and pass its retry_base as base to correct an assumption. Only feasible results update the preview.",
        {"changes": CHANGES, "base": STRING},
        ["changes"],
        "whatif",
    ),
    "compare_plans": ("Compare the saved trip, candidates and checkpoints.", {}, [], "compare"),
    "preview_plan": (
        "Show a candidate from this turn.",
        {"candidate_id": STRING},
        ["candidate_id"],
        "whatif",
    ),
    "update_profile": (
        "Edit saved trip conditions and recalculate.",
        {"changes": CHANGES},
        ["changes"],
        "profile",
    ),
    "apply_plan": (
        "Accept the current preview or live candidate.",
        {"candidate_id": STRING},
        ["candidate_id"],
        "accept",
    ),
    "dismiss_plan": ("Discard the candidate and keep the saved trip.", {}, [], "decline"),
    "report_progress": (
        "Report a completed step using its task ID.",
        {"task": STRING},
        ["task"],
        "confirm",
    ),
    "report_wait": (
        "Report remaining minutes in the current queue.",
        {"minutes": {"type": "integer", "minimum": 0, "maximum": 120}},
        ["minutes"],
        "observe",
    ),
    "simulate_gate_change": (
        "Simulate a gate change.",
        {"gate": {"type": "string", "enum": list(GATES)}},
        [],
        "gate",
    ),
}


def definitions():
    return [
        {
            "type": "function",
            "function": {
                "name": name,
                "description": description,
                "parameters": {
                    "type": "object",
                    "properties": fields,
                    "required": required,
                    "additionalProperties": False,
                },
            },
        }
        for name, (description, fields, required, _) in REGISTRY.items()
    ]


def summary(plan):
    result = {
        key: plan[key]
        for key in (
            "plan_version",
            "status",
            "times",
            "margins_s",
            "security",
            "activities",
            "excluded_activities",
            "buffer_gap_s",
            "search",
            "reason_codes",
            "walk_m",
            "first_late",
            "next_action",
        )
        if key in plan
    }
    result["deadlines"] = plan["deadlines"]
    result["lifts"] = [
        dict(
            id=FAC[e["src"]].get("lift_id", e["src"]),
            from_floor=NODES[e["src"]]["floor_id"],
            to_floor=NODES[e["dst"]]["floor_id"],
            at=stamp(e["start"]),
        )
        for e in plan["events"]
        if e.get("type") == "elevator"
    ]
    result["steps"] = [
        dict(
            task=x["task"],
            label=x["label"],
            dst=x["dst"],
            floor_id=NODES[x["dst"]]["floor_id"],
            arrival=stamp(x["arrival"]),
            end=stamp(x["end"]),
            queue_min=x["wait"] / 60,
            service_min=x["service"] / 60,
            stay_min=x["stay"] / 60,
            leave_by=x.get("leave_by"),
            activity_ids=x["activity_ids"],
        )
        for x in plan["steps"]
    ]
    return result


def ordering_diagnostics(state, profile, conflicts):
    """Probe new ordering edges on copies. These are explanations, never candidates."""
    unreachable = {c["task"] for c in conflicts if c["reason"] == "NO_ROUTE"}
    previous = {a["id"]: a for a in planning_base(state)["activities"]}
    probes = 0
    for activity in profile["activities"]:
        key = activity["id"]
        if key not in unreachable or key in state["done"]:
            continue
        for field in ("before", "after"):
            for reference in activity[field]:
                if reference in previous.get(key, {}).get(field, []):
                    continue
                if probes >= 4:
                    return
                probes += 1
                edit = {"id": key, field: [x for x in activity[field] if x != reference]}
                _, alternative = trial(state, {"upsert_activities": [edit]}, base=profile)
                if alternative["status"] not in ("ok", "tight"):
                    continue
                stop = next((a for a in alternative["activities"] if a["id"] == key), None)
                if stop:
                    yield dict(
                        activity=key,
                        without={field: reference},
                        facility_id=stop["facility_id"],
                        order=[step["task"] for step in alternative["steps"]],
                        status=alternative["status"],
                    )


class Tools:
    def __init__(self, state):
        self.state = state
        self.candidates = {}
        self.last_tool = None

    def invoke(self, name, args):
        self.last_tool = REGISTRY[name][-1]
        return getattr(self, name)(**args)

    @property
    def profile(self):
        return self.state["preview"] or self.state["profile"]

    def get_journey_context(self):
        s = self.state
        candidate = s["proposal"] or (s["plan"] if s["preview"] else None)
        if not candidate and s.get("live_trial"):
            candidate = s["live_trial"]["plan"]
        return dict(
            date=CAT["date"],
            mode=s["mode"],
            now=hhmm(s["now"]),
            profile=s["profile"],
            preview=s["preview"],
            live_trial_profile=s.get("live_trial", {}).get("profile"),
            done=s["done"],
            gate=s["gate"],
            missed=s.get("missed"),
            stopped_since=(s.get("stationary") or {}).get("since"),
            preferred_security=s.get("lane") or "auto",
            timing_advice=s.get("urgency"),
            current=observation(s["plan"], s["now"]) if s["mode"] == "live" and not s.get("missed") else None,
            plan=summary(s.get("failure", s["plan"])),
            candidate_id=candidate["plan_version"] if candidate else None,
            candidate=summary(candidate) if candidate and candidate is not s["plan"] else None,
        )

    def list_flights(self):
        return [
            {k: v[k] for k in ("id", "number", "destination", "departure", "international")}
            for v in FLIGHTS.values()
        ]

    def get_flight_info(self, flight=None):
        flight = FLIGHT_IDS[flight or self.profile["flight"]]
        s = self.state
        info = dict(FLIGHTS[flight])
        if flight == self.profile["flight"]:
            info["gate"] = s["gate"]
        else:
            info["gate"] = gate_at(
                flight,
                self.profile["scenario"],
                s["now"] if s["mode"] == "live" else seconds(self.profile["start"]),
            )
        return info

    def get_facility_info(self, station=None, type=None):
        if not station:
            return {
                key: dict(
                    name=f["name"],
                    floor=f["floor_id"],
                    type=f["type"],
                    access=ACCESS[f["zone_id"]],
                    activity=key in STOPS,
                )
                for key, f in FAC.items()
                if not type or f["type"] == type
            }
        s, p = self.state, self.profile
        now = s["now"]
        env = environment(
            p["flight"],
            p["scenario"],
            now if s["mode"] == "live" else seconds(p["start"]),
            s["closed"],
        )
        f = env["facilities"][station]
        info = {
            k: f[k]
            for k in (
                "facility_id",
                "type",
                "access",
                "has_queue",
                "name",
                "floor_id",
                "open_at",
                "close_at",
                "description",
                "eligibility",
                "processing_min",
                "step_free",
            )
        }
        info.update(
            at=hhmm(now), open=f["opens"] <= now < f["closes"] and not closed(env, station, now)
        )
        if f["type"] == "elevator":
            info.update(lift_id=f.get("lift_id"), wheelchair_lift=f.get("wheelchair_lift", False))
        info["activity"] = station in STOPS
        if info["open"] and f["has_queue"]:
            try:
                info["wait_s"] = predict_wait(env, station, now)
            except Missing:
                info["wait_s"] = None
        return info

    def search_airport_policy(self, query, flight=None, flight_type=None):
        scope = knowledge.scope_for(FLIGHT_IDS[flight or self.profile["flight"]])
        if flight_type:
            scope["flight_type"] = flight_type
        return knowledge.search_airport_policy(query, scope)

    def simulate_plan(self, changes, base=None):
        source = (
            self.state["profile"]
            if base == "formal"
            else self.candidates[base][0] if base and base != "current" else None
        )
        profile, plan = trial(self.state, changes, source)
        return self._candidate(profile, plan)

    def _candidate(self, profile, plan):
        key = plan["plan_version"]
        self.candidates[key] = (profile, plan)
        return self.preview_plan(key)

    def preview_plan(self, candidate_id):
        profile, plan = self.candidates[candidate_id]
        gate = self.state["gate"] if self.state["mode"] == "live" else starting_gate(profile)
        result = dict(
            candidate_id=candidate_id,
            profile=profile,
            flight=FLIGHTS[profile["flight"]] | {"gate": gate},
            **summary(plan)
        )
        if plan["status"] in ("ok", "tight"):
            show_trial(self.state, profile, plan)
        else:
            # Failure is a branch for this turn only. Keep the last usable plan
            # and let the model distinguish traveller constraints from guesses.
            conflicts = plan.get("conflicts", [])
            checks = list(ordering_diagnostics(self.state, profile, conflicts))
            if checks:
                # Other rejected branches may mention perfectly reachable stops.
                # Report the ordering conflicts verified by an actual re-solve.
                focus = {check["activity"] for check in checks}
                conflicts = [c for c in conflicts if c["task"] in focus]
                result["reason_codes"] = ["ORDER_CONFLICT"]
            result["planning_feedback"] = dict(
                retry_base=candidate_id,
                ordering_checks=checks,
                conflicts=[
                    (
                        c
                        | {
                            "access": ACCESS[FAC[c["dst"]]["zone_id"]],
                            "floor_id": FAC[c["dst"]]["floor_id"],
                        }
                        if c["dst"] in FAC
                        else c
                    )
                    for c in conflicts[:12]
                ],
                done=self.state["done"],
                guidance=(
                    "No change applied. Check without against the traveler's exact words. "
                    "If explicitly requested, stop calling tools. Explain the conflict and ask about the alternative order. "
                    "If you inferred this constraint, retry simulate_plan with the same activity ID."
                ),
            )
        return result

    def compare_plans(self):
        original = self.state.get("original", self.state["plan"])
        return dict(
            current=summary(original),
            candidates=[summary(p) for _, p in self.candidates.values()],
            security=self.state["plan"].get("alternatives", []),
        )

    def _command(self, action, **args):
        # Button notifications stay out of the model's conversation.
        draft = deepcopy(self.state)
        execute(draft, action, args)
        if action == "profile":
            plan = draft.get("failure", draft["plan"])
            if plan["status"] not in ("ok", "tight"):
                return self._candidate(draft["profile"], plan)
        draft["messages"] = self.state["messages"]
        self.state.clear()
        self.state.update(draft)
        return self.get_journey_context()

    def update_profile(self, changes):
        return self._command("profile", **changes)

    def apply_plan(self, candidate_id):
        return self._command("accept", candidate_id=candidate_id)

    def dismiss_plan(self):
        return self._command("plan" if self.state["preview"] else "decline")

    def report_progress(self, task):
        return self._command("confirm", task=task)

    def report_wait(self, minutes):
        return self._command("observe", minutes=minutes)

    def simulate_gate_change(self, gate=None):
        return self._command("gate", gate=gate)
