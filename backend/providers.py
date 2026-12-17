"""Server-side configuration for the journey assistant."""

import os
from pathlib import Path
from typing import NamedTuple

from dotenv import dotenv_values

from . import deepseek

OPENAI_URL = "https://api.openai.com/v1/chat/completions"
LOCAL = dotenv_values(Path(__file__).with_name(".env"), interpolate=False)


class Provider(NamedTuple):
    name: str
    url: str
    model: str
    key: str


def config():
    if os.getenv("RBCC_OFFLINE") == "1":
        return None
    # Only the dedicated backend file opts in automatically. Avoid consuming a
    # general-purpose shell key unless the user explicitly selects OpenAI.
    local_key = (LOCAL.get("OPENAI_API_KEY") or "").strip()
    if local_key or os.getenv("RBCC_AI_PROVIDER") == "openai":
        key = os.getenv("OPENAI_API_KEY", local_key).strip()
        model = os.getenv("OPENAI_MODEL") or LOCAL.get("OPENAI_MODEL") or "gpt-4.1-mini"
        return Provider("OpenAI", OPENAI_URL, model.strip(), key) if key else None

    settings = deepseek.config()
    if settings:
        url, model, key = settings
        return Provider("DeepSeek" if url == deepseek.ENDPOINT else "LLM", url, model, key)
    return None
