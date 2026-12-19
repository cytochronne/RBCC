#!/bin/bash
# Expo Go preview and optional server-side chat.
set -eu
umask 077

fail() {
    printf '%s\n' "$1" >&2
    if [ -t 0 ]; then
        read -r -p '按回车键退出。' _ || true
    fi
    exit 1
}

[ "$(uname -s)" = Darwin ] || fail '请在 Mac 上运行 Yuntu-App.command。'
SSH_CONNECTION="${SSH_CONNECTION:-}"
[ -t 0 ] && [ -t 1 ] && [ -t 2 ] && [ -z "$SSH_CONNECTION${SSH_CLIENT:-}${SSH_TTY:-}" ] ||
    fail '请使用 Mac 本机终端。'
cd "$(dirname "$0")" || fail '无法进入项目目录。'
export PATH="/opt/homebrew/opt/node@24/bin:/usr/local/opt/node@24/bin:/opt/homebrew/bin:/usr/local/bin:$PATH"
unset PYTHONHOME PYTHONPATH
python=".venv/bin/python"
if [ ! -x "$python" ]; then
    [ ! -e .venv ] || fail '已有的 .venv 无法使用，请先检查 Python 环境。'
    for installer in python3 python3.14 python3.13 python3.12 python3.11; do
        if command -v "$installer" >/dev/null && "$installer" -I -c 'import sys; sys.exit(sys.version_info < (3, 11))'; then
            "$installer" -I -m venv .venv || fail '创建项目 Python 环境失败。'
            break
        fi
    done
fi
[ -x "$python" ] && "$python" -I -c 'import sys; sys.exit(sys.version_info < (3, 11) or sys.prefix == sys.base_prefix)' ||
    fail '需要 Python 3.11 或更新版本，并使用项目内的 .venv。'

if ! "$python" -I -c 'import cryptography, dotenv, fastapi, httpx, multipart, pydantic, uvicorn
from cryptography.hazmat.primitives.ciphers.aead import AESSIV' 2>/dev/null; then
    printf '%s\n' '正在为云途安装项目依赖，首次运行可能需要联网。'
    "$python" -I -m pip install --disable-pip-version-check --quiet -r requirements.txt ||
        fail '依赖安装失败，请检查网络和 Python 环境。'
fi
node -e 'const [major,minor]=process.versions.node.split(".").map(Number); process.exit(major>24||major===24&&minor>=3?0:1)' 2>/dev/null ||
    fail '请先安装 Node.js 24.3 或更高版本。Mac 用 Homebrew 可执行 brew install node@24'
if [ ! -x mobile/node_modules/.bin/expo ] || ! cmp -s mobile/package-lock.json mobile/node_modules/.yuntu-lock; then
    printf '%s\n' '首次运行或依赖更新，正在安装 Expo。'
    (cd mobile && unset OPENAI_API_KEY DEEPSEEK_API_KEY AMAP_WEB_SERVICE_KEY RBCC_LLM_KEY && npm ci --no-fund --no-audit && cp package-lock.json node_modules/.yuntu-lock) ||
        fail 'Expo 安装失败，请检查 npm 网络连接。'
fi
(
    cd mobile
    unset OPENAI_API_KEY DEEPSEEK_API_KEY AMAP_WEB_SERVICE_KEY RBCC_LLM_KEY
    export EXPO_NO_DOTENV=1
    if ! node_modules/.bin/expo whoami >/dev/null 2>&1; then
        printf '%s\n' 'Expo 跨网预览需要登录 Expo 账号。请按提示登录，勿在此输入模型 Key。'
        node_modules/.bin/expo login
    fi
) || fail 'Expo 未能登录。'
"$python" -B -m deploy.expo || fail 'Expo 启动失败，请查看上面的提示。'
