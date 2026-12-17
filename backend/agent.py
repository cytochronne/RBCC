"""Chat entry point. Only the model selects tools and writes the reply."""

import httpx

from . import deepseek
from .runtime import ModelError, model_turn
from .simulation import note
from .tools import Tools


def chat(state, text):
    settings = deepseek.config()
    if not settings:
        raise ModelError(
            "Chat needs a model connection. Start the app with Start-DeepSeek.cmd.", 503
        )

    tools = Tools(state)
    reply = model_turn(tools, text, settings, httpx.post)
    note(state, text, "user")
    note(state, reply)
    state.update(agent="model", tool=tools.last_tool)
    return state
