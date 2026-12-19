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
export PATH="$PATH:/opt/homebrew/bin:/usr/local/bin"
unset PYTHONHOME PYTHONPATH OPENAI_API_KEY DEEPSEEK_API_KEY AMAP_WEB_SERVICE_KEY RBCC_LLM_KEY
export EXPO_NO_DOTENV=1
action="${1:-preview}"
case "$action" in
    preview|lan|ngrok|apk|ios|ios-simulator|relay) ;;
    *) fail '用法  ./Yuntu-App.command [preview|lan|ngrok|apk|ios|ios-simulator|relay]' ;;
esac

# Use the same Node engine ranges as Expo SDK 58, RN 0.88 and Metro.
# A Finder launch often skips the nvm/Volta shell initialization.
node_ready() {
    local bin="$1"
    [ -x "$bin/node" ] && [ -x "$bin/npm" ] &&
        "$bin/node" -e 'const [major, minor] = process.versions.node.split(".").map(Number);
            process.exit((major === 22 && minor >= 13) || (major === 24 && minor >= 3) || major >= 26 ? 0 : 1)' 2>/dev/null
}

choose_node() {
    local bin current
    current="$(command -v node || true)"
    for bin in "${current%/*}" "$HOME/.volta/bin" \
               /opt/homebrew/opt/node@22/bin /opt/homebrew/opt/node@24/bin \
               /usr/local/opt/node@22/bin /usr/local/opt/node@24/bin \
               /opt/homebrew/bin /usr/local/bin \
               "${NVM_DIR:-$HOME/.nvm}"/versions/node/v{22,24,26}.*/bin; do
        if [ -n "$bin" ] && node_ready "$bin"; then
            export PATH="$bin:$PATH"
            printf '云途 · 使用 Node.js %s\n' "$(node --version)"
            return
        fi
    done
    fail '需要 Node.js 22.13+（22 系列）、24.3+（24 系列）或 26+。如果终端中已安装，请从终端执行 ./Yuntu-App.command。'
}

if [ "$action" != relay ]; then
    choose_node
    for file in mobile/bundle/phone.json mobile/bundle/t2-model.json; do
        [ -s "$file" ] || fail "缺少 $file，请更新当前分支或在 frontend 中运行 pnpm build:mobile。"
    done
    if [ ! -x mobile/node_modules/.bin/expo ] || ! cmp -s mobile/package-lock.json mobile/node_modules/.yuntu-lock; then
        printf '%s\n' '首次运行或依赖更新，正在安装 Expo。'
        (cd mobile && npm ci --no-fund --no-audit && cp package-lock.json node_modules/.yuntu-lock) ||
            fail 'Expo 安装失败，请检查 npm 网络连接。'
    fi
    if [ "$action" != preview ] && [ "$action" != lan ] && [ "$action" != ngrok ]; then
        printf '%s\n' '将上传手机端工程到 Expo EAS 云构建。请使用团队的 Expo 账号，iOS 真机需要 Apple 签名。'
        (cd mobile && npm run "build:$action") ||
            fail 'EAS 构建未完成，请查看上方的 Expo 登录、项目和签名提示。'
        exit 0
    fi
fi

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
if [ "$action" = relay ]; then
    "$python" -B -m deploy.expo --relay || fail '云途中继未能启动，请查看上方提示。'
    exit 0
fi
(
    cd mobile
    if ! node_modules/.bin/expo whoami >/dev/null 2>&1; then
        printf '%s\n' '请登录 Expo 账号，iPhone 上的 Expo Go 也要登录同一账号。勿在此输入模型 Key。'
        node_modules/.bin/expo login
    fi
) || fail 'Expo 未能登录。'
"$python" -B -m deploy.expo --transport "$action" || fail 'Expo 启动失败，请查看上面的提示。'
