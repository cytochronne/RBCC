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
    "The previous completion was malformed and discarded. None of its operations ran. "
    "Continue using the existing results. Use native tool_calls for tools. Do not repeat "
    "successful actions. Only write traveler-facing English in content, without tool markup."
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
            raise ModelError("The model timed out. Try again.", 504)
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
                raise ModelError(
                    "The model could not complete the tool request. Nothing was saved. Try again."
                )
            repaired = True
            # Retry just this completion. Never parse or execute text as tool calls.
            messages[0] = {"role": "system", "content": messages[0]["content"] + "\n\n" + REPAIR}
            if turn == MAX_ROUNDS:
                limit = MAX_ROUNDS + 1
            continue
        if not calls:
            if not content or not content.strip():
                raise ModelError("No reply received. Please try again.")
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
    raise ModelError("The assistant reached the tool limit. Try a shorter request.")
