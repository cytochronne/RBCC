"""Full product API integration tests, isolated from personal sessions."""

import json
import os
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch
import httpx
from fastapi.testclient import TestClient
from backend import main
from backend.airport import seconds


class Journey(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        db = patch.object(main, "DB", Path(temp.name) / "demo.sqlite")
        db.start()
        self.addCleanup(db.stop)
        local = patch("backend.providers.LOCAL", {})
        local.start()
        self.addCleanup(local.stop)
        env = patch.dict(os.environ, {
            "RBCC_LLM_URL": "", "RBCC_AI_PROVIDER": "", "OPENAI_API_KEY": "",
            "OPENAI_MODEL": "", "RBCC_OFFLINE": "0",
        })
        env.start()
        self.addCleanup(env.stop)
        self.client = TestClient(main.app)
        self.addCleanup(self.client.close)
        self.state = self.client.post("/api/journeys").json()
        self.path = "/api/journeys/" + self.state["id"]

    def command(self, action, expected=200, **args):
        res = self.client.post(
            self.path + "/commands",
            json=dict(revision=self.state["revision"], action=action, args=args),
        )
        self.assertEqual(res.status_code, expected, res.text[:350])
        if expected == 200:
            self.state = res.json()
        return self.state

    def test_preview_reversible(self):
        original = self.state["plan"]
        self.command("preview")
        self.command("advance", at=seconds("14:00"))
        self.assertFalse(self.state["boarded"])
        self.assertEqual(self.state["done"], [])
        self.command("advance", at=seconds("12:33"))
        self.command("chat", text="如果我晚到20分钟呢")
        self.assertEqual(self.state["status"], "late")
        self.command("accept", 422)
        self.command("plan")
        self.assertEqual(self.state["plan"], original)
        self.command("live")
        self.assertEqual(self.state["now"], seconds("12:20"))
        self.assertEqual(self.state["done"], [])

    def test_gate_switch_and_reminder(self):
        s = self.command("gate")
        self.assertEqual((s["gate"], s["now"]), ("G04", seconds("13:03")))
        self.assertEqual(s["done"], ["bag", "security", "buy"])
        self.assertEqual(s["plan"]["margins_s"]["scan"], 240)
        self.assertEqual(s["proposal"]["coffee_s"], 540)
        self.assertEqual(s["proposal"]["leave_by"], "13:09")
        self.command("gate", 422)
        self.command("next", 422)
        self.command("chat", text="同意")
        self.assertEqual(self.state["plan"]["plan_version"], s["proposal"]["plan_version"])
        self.assertEqual(self.state["plan"]["steps"][-2]["arrival"], seconds("13:27"))
        self.command("advance", at=seconds("13:40"))
        self.assertTrue(self.state["reminder"])
        self.assertEqual(self.state["now"], seconds("13:09"))
        self.command("next")
        self.assertFalse(self.state["boarded"])
        self.assertEqual(self.state["now"], seconds("13:30"))
        self.command("next")
        self.assertEqual(self.state["status"], "boarded")
        self.assertEqual(self.state["now"], seconds("13:33"))
        self.assertEqual(self.client.get(self.path).json(), self.state)

    def test_decline_retains_gate(self):
        self.command("gate")
        s = self.command("decline")
        self.assertEqual(s["gate"], "G04")
        self.assertEqual(s["plan"]["times"]["sit"], "13:15")
        self.assertEqual(s["status"], "tight")
        self.command("next")
        self.assertEqual(self.state["now"], seconds("13:15"))

    def test_queue_update(self):
        self.command("live")
        s = self.command("advance", at=seconds("12:30"))
        self.assertEqual(s["active"]["remaining_s"], 360)
        self.command("profile", speed=1.0)
        self.assertEqual(self.state["plan"]["times"]["bag"], "12:40")
        s = self.command("chat", text="还要等 5 分钟")
        self.assertEqual(s["active"]["remaining_s"], 300)
        self.assertEqual(s["plan"]["times"]["bag"], "12:39")
        self.assertEqual(s["done"], [])
        self.command("next")
        self.assertEqual(self.state["done"], ["bag"])
        self.command("advance", 422, at=seconds("12:00"))

    def test_disruption(self):
        self.command("profile", scenario="DISRUPTION")
        self.command("live")
        s = self.command("advance", at=seconds("13:15"))
        self.assertEqual(s["now"], seconds("12:45"))
        self.assertEqual(s["gate"], "G01")
        self.assertIn("电梯", s["messages"][-1]["text"])
        s = self.command("advance", at=seconds("13:15"))
        self.assertEqual(s["gate"], "G04")
        self.assertEqual(s["proposal"]["times"]["sit"], "13:09")

    def test_blockage_and_recovery(self):
        self.command("live")
        self.command("closure", station="E1")
        s = self.command("closure", station="E2")
        self.assertEqual(s["status"], "blocked")
        self.assertFalse(s["plan"]["events"])
        self.command("next", 422)
        self.command("closure", station="E2")
        self.assertEqual(self.state["status"], "ok")

    def test_input_and_version(self):
        self.command("profile", 422, speed=0)
        self.command("profile", 422, flight="bogus")
        self.command("chat", text="我不需要托运")
        self.assertFalse(self.state["profile"]["bag"])
        self.assertNotIn("bag", self.state["plan"]["times"])
        stale = self.client.post(self.path + "/commands", json=dict(revision=0, action="reset"))
        self.assertEqual(stale.status_code, 409)
        self.assertEqual(self.client.get(self.path).json(), self.state)

    def test_query_and_fallback(self):
        self.command("chat", text="托运要准备什么")
        self.assertIn("证件", self.state["messages"][-1]["text"])
        self.command("chat", text="晚到")
        self.assertIn("几分钟", self.state["messages"][-1]["text"])
        settings = {
            "RBCC_LLM_URL": "https://example.invalid",
            "RBCC_LLM_KEY": "fake",
            "RBCC_LLM_MODEL": "demo",
        }
        with patch.dict(os.environ, settings), patch(
            "backend.agent.httpx.post", side_effect=httpx.ReadTimeout("test")
        ):
            s = self.command("chat", text="比较安检")
            self.assertEqual(s["agent"], "fallback")
            self.assertIn("6 分钟", s["messages"][-1]["text"])

    def test_deepseek_uses_backend_key_and_checks_hypotheticals(self):
        settings = {
            "DEEPSEEK_API_KEY": "test-credential",
            "RBCC_LLM_URL": "https://example.invalid",
            "RBCC_LLM_KEY": "",
            "RBCC_OFFLINE": "0",
        }
        tool = {"function": {"name": "profile", "arguments": json.dumps({"coffee": 5})}}
        reply = {"choices": [{"message": {"tool_calls": [tool]}}]}
        with patch.dict(os.environ, settings), patch("backend.agent.httpx.post") as post:
            post.return_value.raise_for_status.return_value.json.return_value = reply
            s = self.command("chat", text="如果只休息五分钟呢？")
            self.assertEqual(post.call_args.args[0], "https://api.deepseek.com/chat/completions")
            self.assertEqual(s["provider"], "DeepSeek")
            self.assertEqual(s["tool"], "whatif")
            self.assertEqual(s["profile"]["coffee"], 15)
            self.assertEqual(s["preview"]["coffee"], 5)
            self.assertNotIn("test-credential", json.dumps(s))

    def test_model_cannot_apply_arbitrary_commands(self):
        settings = {
            "RBCC_LLM_URL": "https://example.invalid",
            "RBCC_LLM_KEY": "fake",
            "RBCC_LLM_MODEL": "demo",
            "RBCC_OFFLINE": "0",
        }
        tool = {"function": {"name": "reset", "arguments": "{}"}}
        with patch.dict(os.environ, settings), patch("backend.agent.httpx.post") as post:
            post.return_value.raise_for_status.return_value.json.return_value = {
                "choices": [{"message": {"tool_calls": [tool]}}]
            }
            s = self.command("chat", text="比较安检")
            self.assertEqual(s["agent"], "fallback")
            self.assertEqual(s["tool"], "compare")
            with patch.dict(os.environ, {"RBCC_OFFLINE": "1"}):
                s = self.command("chat", text="比较安检")
                self.assertIsNone(s["provider"])
                self.assertEqual(s["agent"], "local")
                self.assertEqual(post.call_count, 1)

    def test_openai_tool_uses_only_the_official_backend_endpoint(self):
        tool = {"function": {"name": "profile", "arguments": json.dumps({"bag": False})}}
        reply = {"choices": [{"message": {"tool_calls": [tool]}}]}
        settings = {
            "RBCC_AI_PROVIDER": "openai", "OPENAI_API_KEY": "test-only-key",
            "RBCC_LLM_URL": "https://example.invalid", "RBCC_LLM_KEY": "unrelated",
            "RBCC_LLM_MODEL": "demo",
        }
        with patch.dict(os.environ, settings), patch("backend.agent.httpx.post") as post:
            post.return_value.raise_for_status.return_value.json.return_value = reply
            s = self.command("chat", text="帮我去掉托运")
            self.assertEqual(post.call_args.args[0], "https://api.openai.com/v1/chat/completions")
            self.assertEqual(post.call_args.kwargs["headers"]["Authorization"], "Bearer test-only-key")
            body = post.call_args.kwargs["json"]
            self.assertEqual(body["model"], "gpt-4.1-mini")
            self.assertFalse(body["parallel_tool_calls"])
            self.assertNotIn("thinking", body)
            self.assertEqual(s["provider"], "OpenAI")
            self.assertEqual(s["agent"], "model")
            self.assertFalse(s["profile"]["bag"])
            self.assertNotIn("test-only-key", json.dumps(s))
            with patch.dict(os.environ, {"RBCC_OFFLINE": "1"}):
                self.assertIsNone(self.command("chat", text="比较安检")["provider"])
                self.assertEqual(post.call_count, 1)

    def test_backend_file_and_openai_unavailable(self):
        local = {"OPENAI_API_KEY": "file-only-key", "OPENAI_MODEL": "selected-model"}
        with patch("backend.providers.LOCAL", local), patch(
            "backend.agent.httpx.post", side_effect=httpx.ReadTimeout("timeout")
        ) as post:
            os.environ.pop("OPENAI_API_KEY")
            s = self.command("chat", text="比较安检")
            self.assertEqual(post.call_args.kwargs["json"]["model"], "selected-model")
            self.assertEqual(s["provider"], "OpenAI")
            self.assertEqual(s["agent"], "fallback")
            self.assertIn("6 分钟", s["messages"][-1]["text"])
            self.assertNotIn("file-only-key", json.dumps(s))

    def test_map_and_page(self):
        for path in ("/", "/base-map.js", "/assets/main.js", "/assets/main.css"):
            self.assertEqual(self.client.get(path).status_code, 200)
        self.assertIn("M1", self.client.get("/api/map").json()["nodes"])
