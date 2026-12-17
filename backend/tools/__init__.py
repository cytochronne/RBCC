"""Airport and journey operations exposed to the language model."""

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
    STOPS,
    ACCESS,
    environment,
    hhmm,
    seconds,
    gate_at,
)
from ..journey import execute, show_trial, trial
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
    fields["upsert_activities"] = dict(
        type="array", items=fields["activities"]["items"] | {"required": ["id"]}
    )
    fields["remove_activities"] = dict(type="array", items=STRING)
    return result


CHANGES = change_schema()
# Schema for the model and a short activity label for the UI.
REGISTRY = {
    "get_journey_context": ("读取正式条件、当前计划、现场进度和待确认方案", {}, [], "summary"),
    "list_flights": ("列出模拟机场航班、目的地和起飞时间", {}, [], "summary"),
    "get_flight_info": ("查询航班及手续，默认当前航班", {"flight": FLIGHT}, [], "summary"),
    "get_facility_info": (
        "不传 station 列出机场设施，可按 type 筛选。传入设施编号查看位置、说明、开放状态及当前预计等待秒数。",
        {"station": STRING, "type": STRING},
        [],
        "ask",
    ),
    "search_airport_policy": (
        "检索模拟机场指南。按所问航班或出发类型限定适用范围。",
        {
            "query": STRING,
            "flight": FLIGHT,
            "flight_type": {"type": "string", "enum": ["domestic", "international"]},
        },
        ["query"],
        "ask",
    ),
    "simulate_plan": (
        "按 changes 试算。base 默认沿用当前试算，formal 从正式计划重新开始，也可传本轮候选编号，显示预演或保留现场候选。返回候选编号和实际算入的步骤。",
        {"changes": CHANGES, "base": STRING},
        ["changes"],
        "whatif",
    ),
    "compare_plans": ("比较原计划、本轮候选及安检方案", {}, [], "compare"),
    "preview_plan": (
        "选择本轮多个候选中的一个显示",
        {"candidate_id": STRING},
        ["candidate_id"],
        "whatif",
    ),
    "update_profile": ("修改正式行程条件并重算", {"changes": CHANGES}, ["changes"], "profile"),
    "apply_plan": ("采纳当前预演或现场候选", {"candidate_id": STRING}, ["candidate_id"], "accept"),
    "dismiss_plan": ("放弃候选，保留原计划", {}, [], "decline"),
    "report_progress": (
        "报告刚刚完成的手续，task 使用行程中的任务编号",
        {"task": STRING},
        ["task"],
        "confirm",
    ),
    "report_wait": (
        "报告当前排队还需等待的分钟数",
        {"minutes": {"type": "integer", "minimum": 0, "maximum": 120}},
        ["minutes"],
        "observe",
    ),
    "simulate_gate_change": (
        "在演示中模拟登机口变更",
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
    result["steps"] = [
        dict(
            task=x["task"],
            label=x["label"],
            dst=x["dst"],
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
            current=observation(s["plan"], s["now"]) if s["mode"] == "live" else None,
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
        key = plan["plan_version"]
        self.candidates[key] = (profile, plan)
        return self.preview_plan(key)

    def preview_plan(self, candidate_id):
        profile, plan = self.candidates[candidate_id]
        show_trial(self.state, profile, plan)
        return dict(
            candidate_id=candidate_id,
            profile=profile,
            flight=self.get_flight_info(profile["flight"]),
            **summary(plan)
        )

    def compare_plans(self):
        original = self.state.get("original", self.state["plan"])
        return dict(
            current=summary(original),
            candidates=[summary(p) for _, p in self.candidates.values()],
            security=self.state["plan"].get("alternatives", []),
        )

    def _command(self, action, **args):
        # Button notifications stay out of the model's conversation.
        messages = self.state["messages"]
        execute(self.state, action, args)
        self.state["messages"] = messages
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
