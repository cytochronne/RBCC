"""Bounded tools for the local demo. Remote language understanding is opt-in."""

import json
import re

import httpx

from .airport import FAC, hhmm
from . import providers


def local(text):
    t = text.strip().replace("：", ":").replace("两点", "2点").replace("二十分钟", "20分钟")
    m = re.search(r"(?:还要等|剩余|还要排|还需等待|还要排队)\s*(\d+)\s*分", t)
    if m:
        return "observe", {"minutes": int(m[1])}
    if re.search("几点.*(离开|出发|离店)|还能.*(休息|坐)|最晚", t):
        return "leave", {}
    if re.search("下(一)?步|接下来", t):
        return "next_action", {}
    if re.search("托运.*(准备|证件|哪里|在哪|怎么|什么)|怎么.*托运", t):
        return "ask", {"station": "B01-B03"}
    if re.search("安检.*(准备|证件|哪里|在哪|带什么)", t):
        return "ask", {"station": "SEC-B"}
    if "为什么" in t or "比较" in t or "哪个安检" in t or "哪个口" in t:
        return "compare", {}
    if re.search("登机口.*(变更|更换|变了)|换登机口", t):
        return "gate", {}
    if re.search("已.*托运(完|好|了)|托运完成", t):
        return "confirm", {"task": "bag"}
    if re.search("已.*(过了|通过).*安检|安检完成", t):
        return "confirm", {"task": "security"}
    if re.search("恢复原|回到原|原计划", t):
        return "plan", {}
    if t in ("接受", "同意", "好的", "按建议调整", "采纳建议", "应用方案"):
        return "accept", {}
    if t in ("拒绝", "不调整", "保留原安排"):
        return "decline", {}
    if re.search(r"晚到|晚来|推迟|迟到|提前|晚\s*\d+", t):
        m = re.search(r"(\d+)\s*分", t)
        if m or "半小时" in t:
            return "delay", {"minutes": (int(m[1]) if m else 30) * (-1 if "提前" in t else 1)}
        return "clarify", {}
    updates = {}
    if "FL001" in t.upper() or "东京" in t:
        updates["flight"] = "FL001"
    elif "YG206" in t.upper() or "上海虹桥" in t:
        updates["flight"] = "YG206"
    m = re.search(r"(\d{1,2}):(\d{2})", t)
    if m:
        updates["start"] = f"{int(m[1]):02}:{m[2]}"
    if "地铁" in t:
        updates["origin"] = "M1"
    if "下客" in t:
        updates["origin"] = "D2" if "B" in t else "D1"
    if "高峰" in t or "繁忙" in t:
        updates["scenario"] = "PEAK_HOUR"
    if "正常" in t:
        updates["scenario"] = "NORMAL_DAY"
    if "楼梯" in t or "轮椅" in t or "电梯" in t or "无障碍" in t:
        updates["step_free"] = "可以走楼梯" not in t
    if "托运" in t or "行李箱" in t:
        updates["bag"] = not bool(
            re.search("不(用|需要)?托运|没(有)?(托运|行李)|无托运|取消托运|不带行李", t)
        )
    if "值机" in t:
        updates["online"] = not bool(re.search("没|未|需要值机", t))
    if "慢" in t:
        updates["speed"] = 0.8
    if "走得快" in t or "快走" in t:
        updates["speed"] = 1.25
    m = re.search(r"(?:步速|速度|每秒)\s*(\d+(?:\.\d+)?)", t)
    if m:
        updates["speed"] = float(m[1])
    m = re.search(r"(?:余量|缓冲|预留)\s*(\d+)\s*分", t)
    if m:
        updates["buffer"] = int(m[1])
        updates["strict_buffer"] = "必须" in t
    if "厕所" in t or "卫生间" in t:
        updates["wc"] = not bool(re.search("不去|不用去|取消", t))
    if "咖啡" in t:
        m = re.search(r"咖啡.*?(\d+)\s*分", t)
        updates["coffee"] = 0 if re.search("不喝|取消|不要|跳过", t) else int(m[1]) if m else 15
    m = re.search(r"(必须|至少|需要)休息\s*(\d+)", t)
    if m:
        updates["rest"] = int(m[2])
    if "少走" in t:
        updates["prefer"] = "walk"
    if "少排" in t:
        updates["prefer"] = "wait"
    if updates:
        return "whatif" if re.search("如果|假如|会怎样", t) else "profile", updates
    if re.search("几点|余量|时间|下一步|计划|登机", t):
        return "summary", {}
    return "help", {}


def interpret(text, profile, context=None):
    cmd, args = local(text)
    if cmd in ("gate", "accept", "decline", "plan", "confirm", "observe", "leave", "next_action"):
        return cmd, args, "local"
    settings = providers.config()
    if settings:
        name, url, model, key = settings
        options = {"temperature": 0, "max_tokens": 320}
        if name == "OpenAI":
            options = {"max_completion_tokens": 512, "parallel_tool_calls": False, "store": False}
        elif name == "DeepSeek":
            options["thinking"] = {"type": "disabled"}
        tools = [
            ("profile", "修改明确指定的个人条件，只传变化字段"),
            ("whatif", "假设调整条件，不改变原计划"),
            ("delay", "假设晚到多少分钟，提前为负"),
            ("ask", "查询办理知识，station 是 B01-B03、SEC-A、SEC-B 或 CF02"),
            ("compare", "比较安检时间、解释推荐哪个安检口"),
            ("leave", "最晚离店时间和休息安排"),
            ("next_action", "下一项手续"),
            ("summary", "当前计划和检票余量"),
            ("clarify", "需要澄清"),
        ]
        schema = {
            k: {
                "type": (
                    "boolean"
                    if type(v) is bool
                    else "number"
                    if isinstance(v, (float, int))
                    else "string"
                )
            }
            for k, v in profile.items()
        }
        t2 = profile["flight"] == "CAN-T2"
        for name, values in {
            "scenario": ["NORMAL_DAY", "PEAK_HOUR"]
            if t2
            else ["NORMAL_DAY", "PEAK_HOUR", "DISRUPTION"],
            "flight": ["CAN-T2"] if t2 else ["YG206", "FL001"],
            "origin": ["M1", "D1", "D2", "BUS"] if t2 else ["M1", "D1", "D2"],
            "prefer": ["time", "walk", "wait"],
        }.items():
            schema[name]["enum"] = values
        try:
            response = httpx.post(
                url,
                headers={"Authorization": "Bearer " + key},
                timeout=15,
                json={
                    "model": model,
                    **options,
                    "tool_choice": "required",
                    "messages": [
                        {
                            "role": "system",
                            "content": "你是机场行程助手。只选择一个工具，不生成时间或路线。"
                            "假设、如果、试算和 what if 只用 whatif 或 delay，禁止修改原计划。"
                            "profile 用于明确更新需求。查询安检选择原因用 compare。"
                            "start 为 HH:MM，speed 为米/秒，coffee 是希望喝咖啡的分钟数，rest 是必须的最低休息时间，"
                            "buffer 是检票余量分钟数，step_free 为无台阶，online 为已值机，bag 为托运，"
                            "origin 为地铁 M1 或下客点 D1/D2。当前旅客条件和行程阶段 "
                            + json.dumps([profile, context], ensure_ascii=False),
                        },
                        {"role": "user", "content": text},
                    ],
                    "tools": [
                        {
                            "type": "function",
                            "function": {
                                "name": n,
                                "description": desc,
                                "parameters": {
                                    "type": "object",
                                    "properties": (
                                        schema
                                        if n in ("profile", "whatif")
                                        else (
                                            {"minutes": {"type": "integer"}}
                                            if n == "delay"
                                            else (
                                                {"station": {"type": "string"}}
                                                if n == "ask"
                                                else {}
                                            )
                                        )
                                    ),
                                },
                            },
                        }
                        for n, desc in tools
                    ],
                },
            )
            call = response.raise_for_status().json()["choices"][0]["message"]["tool_calls"][0][
                "function"
            ]
            proposed = json.loads(call["arguments"])
            name = call["name"]
            if name not in dict(tools) or not isinstance(proposed, dict):
                raise ValueError("Invalid tool")
            if name in ("profile", "whatif"):
                if not proposed or not proposed.keys() <= schema.keys():
                    raise ValueError("Invalid fields")
                if name == "profile" and re.search("假如|如果|试算|假设|what if", text, re.I):
                    name = "whatif"
            elif name == "delay":
                if type(proposed.get("minutes")) is not int or abs(proposed["minutes"]) > 720:
                    raise ValueError("Invalid delay")
            elif name == "ask" and proposed.get("station") not in FAC:
                raise ValueError("Invalid facility")
            return name, proposed, "model"
        except (httpx.HTTPError, ValueError, IndexError, KeyError, TypeError):
            return cmd, args, "fallback"
    return cmd, args, "local"


def reason(plan):
    if plan["status"] == "blocked":
        if "BUFFER_REQUIRED" in plan["reason_codes"]:
            return "无法严格保留检票余量。请提前抵达，或调整余量目标。"
        return "当前条件下没有合法通路。请检查停用设施、无台阶要求或更换入口。"
    if plan["status"] == "needs_info":
        return "缺少可用的时段或进度信息，请核实出发时间与当前位置。"
    if plan["status"] == "late":
        key = plan["first_late"]
        name = {"bag": "托运", "checkin": "值机", "scan": "检票"}[key]
        step = next(x for x in plan["steps"] if x["task"] == key)
        return (
            f"{hhmm(step['arrival'])} 抵达，等候 {step['wait'] / 60:g} 分钟，办理 {step['service'] / 60:g} 分钟。"
            f"预计 {plan['times'][key]} 才能完成{name}，超时 {round(-plan['margins_s'][key] / 60, 2):g} 分钟。"
            + (
                "取消后面的咖啡也无法补救，建议提前到达。"
                if key != "scan"
                else "请尽早前往登机口并联系航司。"
            )
        )
    if plan["status"] == "boarded":
        return "已登机，本次出发行程已完成。祝旅途愉快！"
    margin = plan["margins_s"]["scan"]
    return (
        f"推荐安检 {plan['security']}，预计 {plan['times']['scan']} 完成检票，余量 {margin // 60} 分钟。"
        + ("仍低于你期望的缓冲时间。" if plan["status"] == "tight" else "")
    )


def compare(plan):
    alts = plan.get("alternatives", [])
    if len(alts) < 2:
        return reason(plan)
    a, b = sorted(alts, key=lambda x: x["end"])
    return (
        f"安检 {a['security']} 路程 {a['move'] / 60:.1f} 分钟，排队 {a['wait'] / 60:g} 分钟。"
        f"{b['security']} 口路程 {b['move'] / 60:.1f} 分钟，排队 {b['wait'] / 60:g} 分钟。"
        f"安检 {a['security']} 预计 {hhmm(a['end'])} 完成，比 {b['security']} 早 "
        f"{round((b['end'] - a['end']) / 60, 1):g} 分钟。已合并考虑步行、排队和办理时间。"
    )


def answer(cmd, args, plan, facilities=FAC):
    if cmd == "ask":
        f = facilities.get(args.get("station"))
        if f:
            return f"{f['floor_id']} · {f['name']}。{f['eligibility']}。{f['description']}"
    if cmd == "compare":
        return compare(plan)
    if cmd == "leave":
        if plan.get("leave_by"):
            return f"计划 {plan['times']['sit']} 出发。按当前路线和余量目标，最晚 {plan['leave_by']} 离开休息区。"
        return "当前没有可安排的离店时间。" + reason(plan)
    if cmd == "summary":
        return reason(plan)
    if cmd == "clarify":
        return "你想把到达时间提前或推迟几分钟？例如「晚到 20 分钟」。"
    return "可以告诉我「12:20 到地铁站，已值机，有托运，不能走楼梯」或试试「晚到 20 分钟」「比较安检」「托运要准备什么」。"
