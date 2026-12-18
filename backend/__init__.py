"""Read local provider settings without sourcing shell commands or replacing exported values."""

import os
from pathlib import Path

from dotenv import dotenv_values


def load_local_settings(path: Path):
    allowed = {
        "DEEPSEEK_API_KEY",
        "DEEPSEEK_MODEL",
        "AMAP_WEB_SERVICE_KEY",
        "GATEMATE_TERMINAL_DIR",
        "GATEMATE_MODEL_T2_DIR",
        "RBCC_OFFLINE",
        "RBCC_AGENT_ENABLED",
    }
    for key, value in dotenv_values(path, interpolate=False, encoding="utf-8-sig").items():
        if key in allowed and value and value.strip():
            os.environ.setdefault(key, value.strip())


load_local_settings(Path(__file__).resolve().parents[1] / ".env")
