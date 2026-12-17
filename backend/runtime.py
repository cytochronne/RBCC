"""Multi-turn tool calling using the OpenAI-compatible chat completions API."""

import json
from pathlib import Path
from time import monotonic

from . import deepseek
from .protocol import needs_repair, visible_messages
from .tools import definitions

PROMPT = Path(__file__).with_name("prompts") / "system.md"
MAX_ROUNDS, TIME_BUDGET = 6, 25
REPAIR = (
    "上一条模型输出格式错误，已丢弃，未执行其中的操作。"
    "请根据已有工具结果继续。需要调用工具时必须通过原生 tool_calls 字段发起，"
    "不要重复执行已成功的操作。content 只能包含给旅客的自然语言，禁止输出工具标记或调用参数。"
)


class ModelError(RuntimeError):
    def __init__(self, message, status=502):
        super().__init__(message)
        self.status = status


def model_turn(tools, text, settings, post):
    url, model, key = settings
    messages = [{"role": "system", "content": PROMPT.read_text(encoding="utf8")}]
    messages.extend(
        {"role": m["role"], "content": m["text"]} for m in visible_messages(tools.state["messages"])
    )
    messages.append({"role": "user", "content": text})
    deadline = monotonic() + TIME_BUDGET
    turn, limit = 1, MAX_ROUNDS
    repaired = False
    while turn <= limit:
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
                "tool_choice": "none" if turn == limit else "auto",
            },
        )
        message = response.raise_for_status().json()["choices"][0]["message"]
        calls = message.get("tool_calls")
        content = message.get("content")
        if needs_repair(content, calls):
            if repaired:
                raise ModelError("模型未能正确调用工具，本次操作未保存，请重试。")
            repaired = True
            # Retry just this completion. Never parse or execute text as tool calls.
            messages[0] = {"role": "system", "content": messages[0]["content"] + "\n\n" + REPAIR}
            if turn == MAX_ROUNDS:
                limit = MAX_ROUNDS + 1
            continue
        if not calls:
            if not content or not content.strip():
                raise ModelError("模型没有返回回复，请重试。")
            return content
        if turn == limit:
            break

        messages.append({"role": "assistant", "content": content, "tool_calls": calls})
        for call in calls:
            function = call["function"]
            try:
                result = tools.invoke(function["name"], json.loads(function["arguments"]))
            except (KeyError, TypeError, ValueError) as exc:
                # The model can correct a tool call or ask the user for missing details.
                result = {"error": str(exc)}
            # Reserve one extra tool round if the last available attempt failed.
            if turn == MAX_ROUNDS - 1 and ("planning_feedback" in result or "error" in result):
                limit = MAX_ROUNDS + 1
            messages.append(
                {
                    "role": "tool",
                    "tool_call_id": call["id"],
                    "content": json.dumps(result, ensure_ascii=False),
                }
            )
        turn += 1
    raise ModelError("模型达到本轮工具调用上限，尚未给出答复。")
