"""Single writer for a journey. Preview and simulated live clocks never share progress."""

from typing import Literal
from pydantic import BaseModel, ConfigDict, Field
from algorithms.handoff import solve
from algorithms.replanning import checkpoint
from algorithms.waiting import predict_wait, Missing, Blocked
from .airport import environment, FLIGHTS, CAT, FAC, seconds, hhmm
from .simulation import GATE_CHANGE, boundary, observation, note, publications
from . import agent


class Profile(BaseModel):
    model_config = ConfigDict(extra="forbid")
    flight: Literal["YG206", "FL001"] = "YG206"
    scenario: Literal["NORMAL_DAY", "PEAK_HOUR", "DISRUPTION"] = "NORMAL_DAY"
    start: str = Field("12:20", pattern=r"^(0[5-9]|1[0-9]|20):[0-5][0-9]$")
    origin: Literal["M1", "D1", "D2"] = "M1"
    speed: float = Field(0.8, ge=0.5, le=2)
    step_free: bool = True
    bag: bool = True
    online: bool = True
    coffee: int = Field(15, ge=0, le=30)
    rest: int = Field(0, ge=0, le=30)
    buffer: int = Field(10, ge=0, le=45)
    strict_buffer: bool = False
    wc: bool = False
    prefer: Literal["time", "walk", "wait"] = "time"


def calculate(s, p, *, at=None, lock=False, remaining=None):
    f = FLIGHTS[p["flight"]]
    flight = {k: seconds(v) if isinstance(v, str) and ":" in v else v for k, v in f.items()}
    flight["gate"] = s["gate"]
    j = dict(
        pos=p["origin"],
        at_s=seconds(p["start"]),
        profile=p,
        flight=flight,
        done=[],
        prefix=[],
        history=[],
        mode=s["mode"],
        lock_coffee=lock,
        day=CAT["date"],
        timezone="Asia/Shanghai",
    )
    if at is not None:
        j.update(checkpoint(s["plan"], at, remaining))
    as_of = -1 if at is None else at
    env = environment(p["flight"], p["scenario"], as_of, s["closed"])
    return solve(
        dict(
            journey_id=s["id"],
            revision=s["revision"],
            journey=j,
            airport=env,
            prediction={"method": "table", "as_of": as_of},
            source="airport_simulator",
            data_version=p["flight"] + "-" + p["scenario"] + "-v1",
        )
    )


def fresh(jid, revision=0):
    p = Profile().model_dump()
    s = dict(
        id=jid,
        revision=revision,
        profile=p,
        mode="plan",
        gate="G01",
        closed=[],
        now=seconds(p["start"]),
        messages=[],
        preview=None,
        proposal=None,
        reminder=False,
        done=[],
        boarded=False,
    )
    s["plan"] = calculate(s, p)
    return s


def install(s, profile):
    s.update(
        profile=profile,
        mode="plan",
        gate="G01",
        now=seconds(profile["start"]),
        preview=None,
        proposal=None,
        closed=[],
        done=[],
        boarded=False,
        reminder=False,
        alert="",
    )
    s.pop("original", None)
    s["plan"] = calculate(s, profile)


def restore(s):
    if s.get("original"):
        s["plan"] = s.pop("original")
    s.update(mode="plan", now=seconds(s["profile"]["start"]), preview=None)


def replan(s, reason, remaining=None):
    now = s["now"]
    old = s["plan"]
    fixed = calculate(s, s["profile"], at=now, lock=True, remaining=remaining)
    new = calculate(s, s["profile"], at=now, remaining=remaining)
    if new["status"] in ("blocked", "needs_info"):
        s["alert"] = reason + agent.reason(new)
        s["failure"] = new
        s["proposal"] = None
        note(s, s["alert"])
        return
    s["alert"] = ""
    s.pop("failure", None)
    s["plan"] = fixed if fixed.get("steps") else new
    s["proposal"] = None
    if new.get("coffee_s", 0) < fixed.get("coffee_s", 0) and new["status"] in ("ok", "tight"):
        s["proposal"] = new
        delta = (fixed["coffee_s"] - new["coffee_s"]) // 60
        suggestion = (
            f"建议 {new['times']['sit']} 离开，提前 {delta} 分钟"
            if "sit" in new["times"]
            else "建议取消咖啡停留"
        )
        note(
            s,
            reason + f"原计划的检票余量为 {fixed['margins_s']['scan']/60:g} 分钟。"
            f"{suggestion}，可保留 {new['margins_s']['scan']//60} 分钟余量。",
        )
    else:
        s["plan"] = new
        note(s, reason + agent.reason(new))
    s["change"] = {"from": old["plan_version"], "to": s["plan"]["plan_version"], "at": now}


def start_live(s):
    restore(s)
    if s["plan"]["status"] not in ("ok", "tight"):
        raise ValueError("请先选择可行的正式行程")
    s["mode"] = "live"
    updates = [
        e["title"]
        for _, e in publications(s["profile"], -1, s["now"])
        if e["payload"] and (not e["until"] or seconds(e["until"]) > s["now"])
    ]
    if updates:
        if s["profile"]["scenario"] == "DISRUPTION" and s["now"] >= GATE_CHANGE:
            s["gate"] = "G04"
        replan(s, "现场通告 · " + "，".join(updates) + "。")


def progress(s, target, inject=False):
    plan = s["plan"]
    if not plan["steps"]:
        raise ValueError("当前没有可执行计划")
    start, end = plan["steps"][0]["start"], plan["steps"][-1]["end"]
    target = min(max(start, target), end)
    if s["mode"] == "preview":
        s["now"] = target
        return
    if s["mode"] != "live" or target < s["now"]:
        raise ValueError("现场记录不能倒退")
    if s.get("alert"):
        raise ValueError("请先恢复受阻的通道")
    if s["proposal"]:
        raise ValueError("请先确认调整，或保留原计划")
    if s["boarded"]:
        return
    target, kind, message = boundary(s, target, inject)
    s["now"] = target
    if kind == "gate":
        if target >= plan["steps"][-2]["end"]:
            raise ValueError("已完成检票，无法模拟换口")
        s["gate"] = "G04"
        replan(s, "登机口由 G01 变更为 G04。")
    elif kind == "notice":
        replan(s, message + "。")
    elif kind == "leave":
        s["reminder"] = True
        note(s, f"现在是 {hhmm(target)}，请离开休息区，前往 {s['gate']}。")
    plan = s["plan"]
    s["done"] = [step["task"] for step in plan["steps"] if step["end"] <= target]
    if "board" in s["done"]:
        s["boarded"] = True
        note(s, "模拟现场已确认登机，出发行程结束。")


def apply_command(s, cmd, args):
    p = s["profile"]
    s["revision"] += 1
    if cmd == "reset":
        return fresh(s["id"], s["revision"])
    if cmd == "chat":
        text = str(args.get("text", "")).strip()[:500]
        cmd, args, source = agent.interpret(
            text, p, {"mode": s["mode"], "gate": s["gate"], "done": s["done"]}
        )
        if source == "model" and cmd in ("profile", "whatif"):
            try:
                Profile.model_validate({**p, **args}, strict=True)
            except ValueError:
                cmd, args = agent.local(text)
                source = "fallback"
        s["agent"] = source
        s["tool"] = cmd
        note(s, text, "user")
    if s["boarded"] and cmd not in (
        "summary",
        "ask",
        "compare",
        "clarify",
        "help",
        "leave",
        "next_action",
    ):
        raise ValueError("已登机，请重置后再开始新行程")
    if cmd == "next_action":
        current = observation(s["plan"], s["now"])
        step = next((x for x in s["plan"]["steps"] if x["end"] > s["now"]), None)
        note(
            s,
            s.get("alert")
            or (
                "已到行程终点。"
                if not current or not step
                else f"下一项是{step['label']}，地点 {step['dst']}，预计 {hhmm(step['end'])} 完成。"
            ),
        )
    elif cmd in ("summary", "ask", "compare", "clarify", "help", "leave"):
        note(
            s,
            (
                "已确认登机，祝旅途愉快！"
                if s["boarded"]
                else s.get("alert") or agent.answer(cmd, args, s["plan"])
            ),
        )
    elif cmd == "plan":
        if s["mode"] == "live":
            raise ValueError("现场进度已保留，需要重新演示时请重置")
        restore(s)
        s["messages"] = []
    elif cmd in ("profile", "whatif", "delay"):
        if cmd == "delay":
            shift = int(args.get("minutes", 20))
            args = {"start": hhmm(seconds(p["start"]) + shift * 60)}
        new = Profile.model_validate({**p, **args}).model_dump()
        if s["mode"] == "live":
            if cmd != "profile" or any(
                p[k] != new[k] for k in ("flight", "origin", "start", "scenario", "bag", "online")
            ):
                raise ValueError("现场模式只可调整剩余行程的条件，请重置后再试新的出发时间")
            if s["boarded"] or s["proposal"]:
                raise ValueError("请先完成当前操作")
            s["profile"] = new
            replan(s, "已根据当前位置重算。")
        elif cmd == "profile":
            install(s, new)
            note(s, "已更新旅客条件。" + agent.reason(s["plan"]))
        else:
            if not s["preview"]:
                s["original"] = s["plan"]
            s.update(mode="preview", preview=new, now=seconds(new["start"]))
            s["plan"] = calculate(s, new)
            note(s, f"假设 {new['start']} 抵达。" + agent.reason(s["plan"]) + " 原计划已保留。")
    elif cmd == "accept":
        if s["proposal"]:
            s["plan"] = s["proposal"]
            s["profile"]["coffee"] = s["plan"]["coffee_s"] // 60
            s["proposal"] = None
            leave = s["plan"]["times"].get("sit")
            note(s, f"已调整提醒，请在 {leave} 离开休息区。" if leave else "已取消咖啡停留。")
        elif s["preview"] and s["plan"]["status"] in ("ok", "tight"):
            install(s, s["preview"])
            note(s, "已采用预演方案。")
        else:
            raise ValueError("没有可采用的建议")
    elif cmd == "decline" and s["proposal"]:
        s["proposal"] = None
        note(s, "已保留原休息安排。" + agent.reason(s["plan"]))
    elif cmd in ("preview", "live"):
        if s["mode"] == "live":
            raise ValueError("请重置后开始另一次演示")
        if cmd == "live":
            note(s, "已进入模拟现场。可以逐步确认任务，或模拟登机口变更。")
            start_live(s)
            return s
        if s["plan"]["status"] not in ("ok", "tight"):
            raise ValueError("请先选择可行的行程")
        s.update(mode=cmd, now=seconds((s["preview"] or p)["start"]))
    elif cmd in ("advance", "next", "gate", "confirm"):
        if cmd == "gate" and s["mode"] != "live":
            start_live(s)
            if s["proposal"] or s.get("alert"):
                return s
        if cmd == "next":
            target = next((e["end"] for e in s["plan"]["steps"] if e["end"] > s["now"]), s["now"])
        elif cmd == "confirm":
            target = next((e["end"] for e in s["plan"]["steps"] if e["task"] == args["task"]), None)
            if not target or s["mode"] != "live":
                raise ValueError("请在现场引导中确认当前行程包含的任务")
        elif cmd == "gate":
            if s["gate"] != "G01" or s["plan"]["status"] not in ("ok", "tight"):
                raise ValueError("当前无法注入换口事件")
            target = max(s["now"], GATE_CHANGE)
        else:
            target = int(args["at"])
        progress(s, target, cmd == "gate")
    elif cmd == "observe" and s["mode"] == "live" and not s["proposal"]:
        active = observation(s["plan"], s["now"])
        if not active or active["kind"] != "queue":
            raise ValueError("请在现场排队期间报告预计剩余时间")
        remaining = int(args["minutes"])
        if not 0 <= remaining <= 120:
            raise ValueError("剩余时间范围为 0 到 120 分钟")
        replan(s, f"已确认剩余排队 {remaining} 分钟。", remaining * 60)
    elif cmd == "closure" and s["mode"] == "live" and not s["proposal"]:
        station = args["station"]
        if station not in ("E1", "E2", "E3", "E4", "SEC-A", "SEC-B", "CF02"):
            raise ValueError("未知设施")
        if station in s["closed"]:
            s["closed"].remove(station)
        else:
            s["closed"].append(station)
        replan(s, FAC[station]["name"] + (" 已停用。" if station in s["closed"] else " 已恢复。"))
    else:
        raise ValueError("当前阶段不支持此操作")
    return s


def view(s):
    p = s["preview"] or s["profile"]
    t = s["now"]
    env = environment(p["flight"], p["scenario"], t if s["mode"] == "live" else -1, s["closed"])
    waits = {}
    for k, f in FAC.items():
        if f["has_queue"]:
            try:
                waits[k] = predict_wait(env, k, t) // 60
            except (Blocked, Missing):
                waits[k] = None
    public = {k: v for k, v in s.items() if k not in ("original", "failure")}
    public["active"] = observation(s["plan"], t)
    settings = agent.deepseek.config()
    public["provider"] = (
        ("DeepSeek" if settings[0] == agent.deepseek.ENDPOINT else "LLM") if settings else None
    )
    public["status"] = "boarded" if s["boarded"] else s.get("failure", s["plan"])["status"]
    if s.get("failure"):
        public["plan"] = s["failure"]
    return dict(**public, flight=FLIGHTS[p["flight"]], waits=waits, date=CAT["date"])
