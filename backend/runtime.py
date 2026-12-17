"""Multi-turn tool calling using the OpenAI-compatible chat completions API."""

import json
from pathlib import Path
from time import monotonic

from . import deepseek
from .tools import definitions

PROMPT = Path(__file__).with_name("prompts") / "system.md"
MAX_ROUNDS, TIME_BUDGET = 6, 25


class ModelError(RuntimeError):
    def __init__(self, message, status=502):
        super().__init__(message)
        self.status = status


def model_turn(tools, text, settings, post):
    url, model, key = settings
    messages = [{"role": "system", "content": PROMPT.read_text(encoding="utf8")}]
    messages.extend({"role": m["role"], "content": m["text"]} for m in tools.state["messages"])
    messages.append({"role": "user", "content": text})
    deadline = monotonic() + TIME_BUDGET
    for turn in range(1, MAX_ROUNDS + 1):
        left = deadline - monotonic()
        if left <= 0:
            raise ModelError("模型调用超时，请重试。", 504)
        response = post(
            url,
            headers={"Authorization": "Bearer " + key},
            timeout=min(left, 15),
            json={
                "model": model,
                **({"thinking": {"type": "disabled"}} if url == deepseek.ENDPOINT else {}),
                "messages": list(messages),
                "tools": definitions(),
                "tool_choice": "none" if turn == MAX_ROUNDS else "auto",
            },
        )
        message = response.raise_for_status().json()["choices"][0]["message"]
        calls = message.get("tool_calls")
        if not calls:
            if not message.get("content"):
                raise ModelError("模型没有返回回复，请重试。")
            return message["content"]

        messages.append(
            {"role": "assistant", "content": message.get("content"), "tool_calls": calls}
        )
        for call in calls:
            function = call["function"]
            try:
                result = tools.invoke(function["name"], json.loads(function["arguments"]))
            except (KeyError, TypeError, ValueError) as exc:
                # The model can correct a tool call or ask the user for missing details.
                result = {"error": str(exc)}
            messages.append(
                {
                    "role": "tool",
                    "tool_call_id": call["id"],
                    "content": json.dumps(result, ensure_ascii=False),
                }
            )
    raise ModelError("模型达到本轮工具调用上限，尚未给出答复。")
