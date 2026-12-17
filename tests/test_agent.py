"""End-to-end chat commands with no external provider or personal session data."""

import json
import os
import tempfile
import unittest
from pathlib import Path
from unittest.mock import Mock, patch

import httpx
from fastapi.testclient import TestClient

from backend import main
from backend.airport import seconds

QUESTION = "我坐 FL001 去东京，要检查护照吗？我妈妈需要轮椅，在哪里咨询？"
FOLLOWUP = "如果全程不走楼梯，还能喝咖啡吗？"
LEAK = (
    '\n<｜｜DSML｜｜ calls>\n<｜｜DSML｜｜ invoke name="update_profile">\n'
    '<｜｜DSML｜｜ parameter name="changes" string="false">{"bag":false}'
    "</｜｜DSML｜｜ parameter>\n</｜｜DSML｜｜ invoke>\n</｜｜DSML｜｜ calls>"
)


def visit(minutes):
    return {
        "upsert_activities": [
            dict(id="rest", type="seat", duration_min=minutes, after=["security"])
        ]
    }


def call(cid, name, **args):
    return dict(id=cid, type="function", function=dict(name=name, arguments=json.dumps(args)))


def reply(*calls, text=""):
    response = Mock()
    message = dict(tool_calls=list(calls)) if calls else dict(content=text)
    response.raise_for_status.return_value.json.return_value = dict(choices=[dict(message=message)])
    return response


class Agent(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.enterContext(patch.object(main, "DB", Path(temp.name) / "test.sqlite"))
        self.enterContext(
            patch.dict(
                os.environ,
                RBCC_OFFLINE="0",
                RBCC_AGENT_ENABLED="1",
                RBCC_LLM_URL="https://example.invalid",
                RBCC_LLM_KEY="testing",
                RBCC_LLM_MODEL="fake",
            )
        )
        self.client = self.enterContext(TestClient(main.app))
        self.state = self.client.post("/api/journeys").json()
        self.url = "/api/journeys/" + self.state["id"] + "/commands"

    def command(self, action, **args):
        revision = self.state["revision"]
        r = self.client.post(self.url, json=dict(revision=revision, action=action, args=args))
        self.assertEqual(r.status_code, 200, r.text[:300])
        self.state = r.json()
        self.assertEqual(self.state["revision"], revision + 1)
        return self.state["messages"][-1]["text"] if self.state["messages"] else ""

    def chat(self, text):
        return self.command("chat", text=text)

    def snapshot(self):
        return {
            k: self.state.get(k)
            for k in (
                "profile",
                "mode",
                "preview",
                "plan",
                "gate",
                "done",
                "proposal",
                "now",
                "boarded",
            )
        }

    def model(self, responses):
        return self.enterContext(patch("backend.agent.httpx.post", side_effect=responses))

    def tool_results(self, post):
        messages = post.call_args.kwargs["json"]["messages"]
        return {
            m["tool_call_id"]: json.loads(m["content"]) for m in messages if m["role"] == "tool"
        }

    def test_private_setting_is_never_passed_to_model_or_changed_by_tools(self):
        with patch.dict(os.environ, RBCC_WHEELCHAIR="1"):
            self.state = self.client.post("/api/journeys").json()
        self.url = "/api/journeys/" + self.state["id"] + "/commands"
        post = self.model([
            reply(call("a", "get_journey_context")),
            reply(call("b", "update_profile", changes={"wheelchair": False})),
            reply(call("c", "simulate_plan", changes={"step_free": False})),
            reply(text="Take lifts E2 and E4."),
        ])
        self.chat("Which way to my gate?")
        results = self.tool_results(post)
        self.assertIn("error", results["b"])
        for key in ("a", "c"):
            self.assertNotIn("wheelchair", json.dumps(results[key]).lower())
            self.assertNotIn("_access", json.dumps(results[key]))
        self.assertNotIn("wheelchair", json.dumps(post.call_args.kwargs["json"]["tools"]))
        self.assertEqual([row["id"] for row in results["a"]["plan"]["lifts"]], ["E2", "E4"])
        self.assertTrue(main.load(self.state["id"])["_access"])

    def test_ask_after_detour_uses_current_position(self):
        self.command("live")
        self.command("next")
        self.command("move", node="WC01")
        self.assertEqual(self.state["messages"], [])
        post = self.model([
            reply(call("a", "get_journey_context")),
            reply(call("b", "simulate_plan", changes={"speed": 1.1})),
            reply(text="Your next stop is bag drop."),
        ])
        self.chat("What is next?")
        context = self.tool_results(post)["a"]
        self.assertEqual(context["current"]["src"], "WC01")
        self.assertEqual(context["done"], ["checkin"])
        self.assertEqual(self.state["mode"], "live")
        self.assertTrue(self.state["live_candidate"])

    def test_every_chat_goes_to_model_without_local_actions(self):
        prompts = [
            "同意",
            "模拟换口",
            "我已经通过安检了",
            "我不需要托运",
            "ZZ999 几点起飞？",
            "下一步",
        ]
        before = self.snapshot()
        post = self.model([reply(text="模型自由回答 " + str(i)) for i in range(len(prompts))])
        for i, text in enumerate(prompts):
            self.assertEqual(self.chat(text), "模型自由回答 " + str(i))
            self.assertEqual(self.state["agent"], "model")
            messages = post.call_args.kwargs["json"]["messages"]
            self.assertEqual(messages[-1], {"role": "user", "content": text})
            self.assertEqual(self.snapshot(), before)
        self.assertEqual(post.call_count, len(prompts))

    def test_model_chooses_facility_and_plan_for_original_request(self):
        text = "我不想喝咖啡，计划吃个饭再登机"
        final = "先看看安检后的选择。你希望给自己留多长时间？"
        post = self.model(
            [
                reply(call("a", "get_journey_context"), call("b", "get_facility_info")),
                reply(
                    call("c", "get_facility_info", station="FD02"),
                    call(
                        "d",
                        "simulate_plan",
                        changes={
                            "activities": [dict(id="meal", facility_id="FD02", duration_min=10)]
                        },
                    ),
                ),
                reply(text=final),
            ]
        )
        self.assertEqual(self.chat(text), final)
        self.assertEqual(self.state["tool"], "whatif")
        self.assertEqual(self.state["profile"]["activities"], [])
        self.assertEqual(self.state["plan"]["activities"][0]["facility_id"], "FD02")
        self.assertNotIn("buy", self.state["plan"]["times"])
        results = self.tool_results(post)
        self.assertEqual(list(results), list("abcd"))
        self.assertEqual(results["b"]["FD02"]["name"], results["c"]["name"])
        self.assertEqual(results["d"]["times"], self.state["plan"]["times"])
        self.assertIn("meal", results["d"]["times"])
        self.assertEqual([m["text"] for m in self.state["messages"]], [text, final])

    def test_raw_history_and_policy_results_go_to_model(self):
        before = self.snapshot()
        answer = "FL001 经 IM01 出境，轮椅服务可咨询 ASST01。模拟指南 YG-003、YG-006。"
        post = self.model(
            [
                reply(
                    call("a", "get_flight_info", flight="FL001"),
                    call("b", "search_airport_policy", flight="FL001", query="护照检查"),
                    call("c", "search_airport_policy", flight="FL001", query="轮椅"),
                ),
                reply(text=answer),
                reply(text="这趟航班你们打算几点到？"),
                reply(
                    call(
                        "d",
                        "simulate_plan",
                        changes={"flight": "FL001", "start": "11:30", "step_free": True},
                    )
                ),
                reply(text="试算检票时间为 13:23。"),
            ]
        )
        self.assertEqual(self.chat(QUESTION), answer)
        results = self.tool_results(post)
        self.assertTrue(results["a"]["international"])
        self.assertEqual(results["b"]["hits"][0]["document_id"], "YG-003")
        self.assertEqual(results["c"]["hits"][0]["document_id"], "YG-006")
        self.assertEqual(self.snapshot(), before)
        self.chat(FOLLOWUP)
        history = post.call_args.kwargs["json"]["messages"]
        self.assertEqual([m["content"] for m in history[1:]], [QUESTION, answer, FOLLOWUP])
        self.assertEqual(self.snapshot(), before)
        self.chat("十一点半到")
        self.assertEqual(self.state["preview"]["flight"], "FL001")
        self.assertEqual(self.state["plan"]["times"]["scan"], "13:23")
        self.assertEqual(self.state["profile"], before["profile"])

    def test_activity_tools_share_flight_times_and_preserve_other_visits(self):
        from backend.tools import Tools, definitions
        from backend.airport import FLIGHTS
        from backend.journey import fresh

        tools = Tools(fresh("test"))
        self.assertNotIn("$ref", json.dumps(definitions()))
        self.assertEqual({row["id"] for row in tools.list_flights()}, set(FLIGHTS))
        info = tools.get_facility_info(station="CH02")
        self.assertTrue(info["activity"])
        self.assertNotIn("wait_s", info)
        a = tools.simulate_plan(
            {"activities": [dict(id="battery", type="charge", duration_min=10, after=["security"])]}
        )
        b = tools.simulate_plan(
            {
                "upsert_activities": [
                    dict(id="meal", type="food", duration_min=15, after=["battery"])
                ]
            }
        )
        self.assertEqual([v["facility_id"] for v in b["activities"]], ["CH02", "FD02"])
        self.assertEqual(b["deadlines"]["scan"], FLIGHTS[b["profile"]["flight"]]["scan"])
        self.assertNotEqual(b["deadlines"]["scan"], b["times"]["scan"])
        c = tools.simulate_plan(
            {
                "remove_activities": ["meal"],
                "upsert_activities": [dict(id="battery", duration_min=20)],
            }
        )
        self.assertEqual([v["duration_s"] for v in c["activities"]], [1200])
        self.assertEqual(tools.simulate_plan({}, base="formal")["activities"], [])
        self.assertEqual(
            tools.simulate_plan({}, base=a["candidate_id"])["activities"], a["activities"]
        )

    def test_model_updates_without_matching_a_local_phrase(self):
        post = self.model(
            [
                reply(call("a", "update_profile", changes={"bag": False, "prefer": "walk"})),
                reply(call("b", "get_journey_context")),
                reply(text="背包随身带，路线按少走路重算了。"),
            ]
        )
        with patch.dict(os.environ, RBCC_LLM_URL="", DEEPSEEK_API_KEY="testing", RBCC_LLM_KEY=""):
            # Use the default endpoint with a mocked network call.
            del os.environ["RBCC_LLM_URL"]
            answer = self.chat("这次只有随身背包，正式路线尽量省脚力")
        self.assertEqual(answer, "背包随身带，路线按少走路重算了。")
        self.assertEqual(post.call_args.args[0], "https://api.deepseek.com/chat/completions")
        self.assertEqual(self.state["provider"], "DeepSeek")
        self.assertEqual(self.state["revision"], 1)
        self.assertFalse(self.state["profile"]["bag"])
        self.assertEqual(self.state["profile"]["prefer"], "walk")
        self.assertNotIn("bag", self.tool_results(post)["b"]["plan"]["times"])
        self.assertEqual(len(self.state["messages"]), 2)
        self.assertNotIn("testing", json.dumps(post.call_args.kwargs["json"]))

    def test_invalid_call_is_returned_to_the_model_for_correction(self):
        post = self.model(
            [
                reply(call("a", "unknown_tool"), call("b", "simulate_plan", changes=visit(-1))),
                reply(call("c", "simulate_plan", changes=visit(5))),
                reply(text="按五分钟算好了。"),
            ]
        )
        self.assertEqual(self.chat("如果只休息五分钟呢？"), "按五分钟算好了。")
        results = self.tool_results(post)
        self.assertIn("error", results["a"])
        self.assertIn("error", results["b"])
        self.assertEqual(results["c"]["activities"][0]["duration_s"], 300)
        self.assertEqual(self.state["preview"]["activities"][0]["duration_min"], 5)

    def test_multiple_trials_model_selects_and_applies(self):
        def choose(url, **kwargs):
            last = kwargs["json"]["messages"][-1]
            if last["role"] == "user":
                return reply(
                    call("a", "simulate_plan", changes=visit(5)),
                    call("b", "simulate_plan", changes=visit(15)),
                    call("c", "compare_plans"),
                )
            if last["tool_call_id"] == "d":
                return reply(text="我选第一种。")
            plans = json.loads(last["content"])["candidates"]
            self.assertEqual([p["activities"][0]["duration_s"] for p in plans], [300, 900])
            return reply(call("d", "preview_plan", candidate_id=plans[0]["plan_version"]))

        self.model(choose)
        self.chat("对比一下两种停留时长")
        self.assertEqual(self.state["preview"]["activities"][0]["duration_min"], 5)
        self.assertEqual(self.state["profile"]["activities"], [])
        key = self.state["plan"]["plan_version"]
        self.model([reply(call("e", "apply_plan", candidate_id=key)), reply(text="采用了。")])
        self.assertEqual(self.chat("就照这个来"), "采用了。")
        self.assertEqual(self.state["profile"]["activities"][0]["duration_min"], 5)

    def test_no_gate_leak_and_facility_status(self):
        from backend.tools import Tools

        self.command("profile", scenario="DISRUPTION", flight="FL006")
        self.command("live")
        self.assertEqual(Tools(self.state).get_flight_info("FL001")["gate"], "G01")
        self.command("advance", at=seconds("13:05"))
        self.command("advance", at=seconds("13:05"))
        self.assertTrue(Tools(self.state).get_facility_info("E1")["open"])
        self.command("advance", at=seconds("13:05"))
        self.assertFalse(Tools(self.state).get_facility_info("E1")["open"])
        self.assertEqual(Tools(self.state).get_flight_info("FL001")["gate"], "G04")
        self.assertEqual(self.state["gate"], "G02")

    def test_live_context_candidate_and_progress(self):
        self.command("profile", online=True)
        self.command("live")
        t = next(e["start"] for e in self.state["plan"]["events"] if e["kind"] == "queue") + 60
        self.command("advance", at=t)
        before = self.snapshot()
        post = self.model(
            [
                reply(call("a", "simulate_plan", changes=visit(5))),
                reply(text="现场试算。"),
            ]
        )
        self.chat("能否只歇五分钟")
        self.assertEqual(self.snapshot(), before)
        key = self.tool_results(post)["a"]["candidate_id"]
        self.model(
            [
                reply(call("b", "apply_plan", candidate_id=key)),
                reply(text="已采纳。"),
                reply(call("c", "report_wait", minutes=5)),
                reply(text="已重算。"),
                reply(call("d", "report_progress", task="bag")),
                reply(text="已记录。"),
            ]
        )
        self.chat("好")
        self.assertEqual(self.state["profile"]["activities"][0]["duration_min"], 5)
        self.assertEqual(self.state["now"], before["now"])
        self.chat("还要等五分钟")
        self.assertEqual(
            seconds(self.state["plan"]["times"]["bag"]),
            t + 300 + self.state["plan"]["steps"][0]["service"],
        )
        self.command("advance", at=t + 360)
        self.chat("已经交好了")
        self.assertEqual(self.state["done"], ["bag"])

    def test_stale_candidate_rejected_and_proposal_unchanged(self):
        self.command("whatif", **visit(5))
        old = self.state["plan"]["plan_version"]
        self.command("whatif", **visit(10))
        before = self.snapshot()
        post = self.model(
            [reply(call("a", "apply_plan", candidate_id=old)), reply(text="候选已更新。")]
        )
        self.chat("采用旧方案")
        self.assertIn("error", self.tool_results(post)["a"])
        self.assertEqual(self.snapshot(), before)
        self.command("reset")
        self.command(
            "profile",
            activities=[
                dict(
                    id="plug",
                    type="charge",
                    duration_min=46,
                    min_duration_min=5,
                    after=["security"],
                )
            ],
        )
        self.command("gate", gate="G02")
        self.assertIsNotNone(self.state["proposal"])
        before = self.snapshot()
        self.model(
            [reply(call("b", "simulate_plan", changes=visit(3))), reply(text="另一个选项。")]
        )
        self.chat("如果只喝三分钟呢")
        self.assertEqual(self.snapshot(), before)

    def test_last_round_uses_the_remaining_request_for_the_reply(self):
        answer = "**可以按时到达。**\n\n## 时间依据\n- 检票还有 12 分钟余量。"
        post = self.model([reply(call("a", "get_journey_context")), reply(text=answer)])
        with patch("backend.runtime.MAX_ROUNDS", 2):
            self.assertEqual(self.chat("还来得及吗？"), answer)
        self.assertEqual(
            [request.kwargs["json"]["tool_choice"] for request in post.call_args_list],
            ["auto", "none"],
        )
        self.assertEqual(
            self.tool_results(post)["a"]["plan"]["times"]["scan"],
            self.state["plan"]["times"]["scan"],
        )

    def test_protocol_repair_preserves_tool_history_without_executing_markup(self):
        post = self.model(
            [
                reply(call("a", "get_journey_context")),
                reply(text="正在查询。" + LEAK),
                reply(call("b", "simulate_plan", changes=visit(5))),
                reply(text="已试算休息五分钟。"),
            ]
        )
        with patch("backend.runtime.MAX_ROUNDS", 2):
            self.assertEqual(self.chat("帮我试算休息五分钟"), "已试算休息五分钟。")
        prompts = [c.kwargs["json"] for c in post.call_args_list]
        self.assertEqual([p["tool_choice"] for p in prompts], ["auto", "none", "auto", "none"])
        self.assertEqual(prompts[1]["messages"][1:], prompts[2]["messages"][1:])
        self.assertIn("native tool_calls", prompts[2]["messages"][0]["content"])
        self.assertNotIn(LEAK, str(prompts[-1]["messages"]))
        self.assertEqual(list(self.tool_results(post)), ["a", "b"])
        self.assertTrue(self.state["profile"]["bag"])
        self.assertTrue(self.state["preview"]["bag"])
        self.assertEqual(len(self.state["messages"]), 2)
        self.assertNotIn("DSML", str(self.state["messages"]))

    def test_repeated_bad_protocol_aborts_without_persisting_earlier_actions(self):
        self.model(
            [
                reply(call("a", "update_profile", changes={"bag": False})),
                reply(text=LEAK),
                reply(text="< | | DSML | | calls >"),
            ]
        )
        path = self.url.removesuffix("/commands")
        before = self.client.get(path).json()
        response = self.client.post(
            self.url, json=dict(action="chat", revision=0, args={"text": "取消托运"})
        )
        self.assertEqual(response.status_code, 502)
        self.assertNotIn("DSML", response.text)
        self.assertEqual(self.client.get(path).json(), before)

    def test_partial_native_batch_is_discarded_before_any_write(self):
        post = self.model(
            [
                reply(call("a", "update_profile", changes={"bag": False}), {"id": "broken"}),
                reply(text="请确认是否有托运行李。"),
            ]
        )
        self.chat("帮我确认一下行李安排")
        self.assertTrue(self.state["profile"]["bag"])
        self.assertEqual(self.tool_results(post), {})

    def test_old_markup_hidden_in_view_and_model_history_without_editing_storage(self):
        from contextlib import closing

        jid = self.state["id"]
        saved = main.load(jid)
        saved["messages"] = [
            dict(role="user", text="我想调整行程"),
            dict(role="assistant", text=LEAK),
        ]
        with closing(main.connect()) as db, db:
            db.execute("UPDATE journeys SET state=? WHERE id=?", (json.dumps(saved), jid))
        view = self.client.get(self.url.removesuffix("/commands")).json()
        self.assertEqual(view["messages"], saved["messages"][:1])
        self.assertEqual(main.load(jid), saved)
        post = self.model([reply(text="你发来的是协议标记。")])
        self.chat(LEAK)
        history = post.call_args.kwargs["json"]["messages"][1:]
        self.assertEqual([m["role"] for m in history], ["user", "user"])
        self.assertEqual(history[-1]["content"], LEAK)
        self.assertEqual(self.state["messages"][-2]["text"], LEAK)

    def test_live_retry_only_changes_the_inferred_ordering(self):
        self.command("profile", online=True)
        self.command("profile", activities=[dict(id="meal", facility_id="FD02", duration_min=30)])
        self.command("live")
        self.command("advance", at=seconds("12:08"))
        before = self.snapshot()
        request = dict(id="new", type="wc", after=["security"], before=["border"], duration_min=5)

        def respond(url, **kwargs):
            payload = kwargs["json"]
            last = payload["messages"][-1]
            if last["role"] == "user":
                return reply(call("a", "simulate_plan", changes={"upsert_activities": [request]}))
            result = json.loads(last["content"])
            if last["tool_call_id"] == "a":
                self.assertEqual(result["status"], "blocked")
                feedback = result["planning_feedback"]
                self.assertEqual(feedback["done"], ["bag"])
                self.assertEqual(result["reason_codes"], ["ORDER_CONFLICT"])
                self.assertEqual({c["task"] for c in feedback["conflicts"]}, {"new"})
                self.assertTrue(
                    any(
                        c["without"] == {"before": "border"} and c["facility_id"] == "WC03"
                        for c in feedback["ordering_checks"]
                    )
                )
                self.assertTrue(
                    any(
                        c["dst"] == "WC03" and c["task"] == "new" and c["reason"] == "NO_ROUTE"
                        for c in feedback["conflicts"]
                    )
                )
                self.assertEqual(payload["tool_choice"], "auto")
                return reply(
                    call(
                        "b",
                        "simulate_plan",
                        base=feedback["retry_base"],
                        changes={"upsert_activities": [dict(id="new", before=[])]},
                    )
                )
            self.assertEqual(result["status"], "tight")
            self.assertEqual(
                next(step["floor_id"] for step in result["steps"] if step["task"] == "new"), "L2"
            )
            self.assertEqual(payload["tool_choice"], "none")
            return reply(text="可以去，检票余量偏紧。")

        self.model(respond)
        with patch("backend.runtime.MAX_ROUNDS", 2):
            self.chat("请试算安检后去卫生间五分钟，保留用餐。")
        self.assertEqual(self.snapshot(), before)
        candidate = self.state["live_candidate"]
        self.assertEqual({a["facility_id"] for a in candidate["activities"]}, {"WC03", "FD02"})
        self.command("accept", candidate_id=candidate["plan_version"])
        visit_profile = self.state["profile"]["activities"][-1]
        self.assertEqual(visit_profile["after"], ["security"])
        self.assertEqual(visit_profile["before"], [])

    def test_unresolved_explicit_constraint_preserves_previous_preview_and_formal_plan(self):
        self.command("whatif", **visit(5))
        before = self.snapshot()
        restricted = dict(id="charge", facility_id="CH01", duration_min=10, after=["security"])
        post = self.model(
            [
                reply(call("a", "simulate_plan", changes={"upsert_activities": [restricted]})),
                reply(call("b", "update_profile", changes={"upsert_activities": [restricted]})),
                reply(text="安检后无法到达 CH01，可以改去其他充电区吗？"),
            ]
        )
        self.chat("我需要在安检后到 CH01 充电十分钟。")
        for result in self.tool_results(post).values():
            self.assertIn("planning_feedback", result)
            self.assertEqual(result["profile"]["activities"][-1]["facility_id"], "CH01")
        self.assertEqual(before, self.snapshot())

    def test_model_failure_never_falls_back_to_local_reply(self):
        before = self.client.get(self.url.removesuffix("/commands")).json()
        self.model(
            [
                reply(call("p", "update_profile", changes={"bag": False})),
                httpx.ReadTimeout("timeout"),
            ]
        )
        body = dict(revision=0, action="chat", args=dict(text="我不需要托运"))
        self.assertEqual(self.client.post(self.url, json=body).status_code, 504)
        self.model([reply(call("q", "get_journey_context"))])
        with patch("backend.runtime.MAX_ROUNDS", 1):
            self.assertEqual(self.client.post(self.url, json=body).status_code, 502)
        self.assertEqual(self.client.get(self.url.removesuffix("/commands")).json(), before)
