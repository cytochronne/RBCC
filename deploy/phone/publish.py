"""Publish only the short-lived public address and verification key to the QR site."""

import json
import os
from pathlib import Path
import subprocess
import tempfile

from . import OFF
from ..providers import provider

BRANCH = "gh-pages"
REMOTE = "https://github.com/panzersaikou/model_T2.git"
SSH = "git@github.com:panzersaikou/model_T2.git"
ERRORS = (OSError, subprocess.SubprocessError, ValueError)


def git(path, *args, data=None):
    # Use the Mac's existing GitHub auth. Never pass model settings to git,
    # import the app's working tree or execute checkout hooks.
    env = {k: os.environ[k] for k in ("HOME", "PATH", "SSH_AUTH_SOCK", "TMPDIR", "USER") if k in os.environ}
    env.update(GIT_TERMINAL_PROMPT="0", GIT_SSH_COMMAND="ssh -o BatchMode=yes -o StrictHostKeyChecking=yes")
    result = subprocess.run(
        ["git", "-c", "core.hooksPath=/dev/null", "-c", "user.name=Yuntu Demo",
         "-c", "user.email=demo@users.noreply.github.com", *args],
        cwd=path, env=env, input=data or b"", capture_output=True, timeout=20, check=True,
    )
    return result.stdout.decode("utf8").strip()


def update(folder, remote, metadata, *, closing=False):
    if not provider(metadata["origin"]):
        raise ValueError("Unexpected demo origin")
    record = {k: metadata[k] for k in ("origin", "expires", "public", "live")}
    with tempfile.TemporaryDirectory(dir=folder) as scratch:
        repo = Path(scratch)
        git(repo, "init", "-q")
        git(repo, "fetch", "-q", "--depth=1", "--no-tags", remote, "refs/heads/" + BRANCH)
        base = git(repo, "rev-parse", "FETCH_HEAD")
        # Preserve other changes. An older host must never clear a newer demo.
        old = json.loads(git(repo, "show", base + ":session.json"))
        if closing and old != record:
            return
        payload = (json.dumps(OFF if closing else record, separators=(",", ":")) + "\n").encode()
        git(repo, "read-tree", base)
        blob = git(repo, "hash-object", "-w", "--stdin", data=payload)
        git(repo, "update-index", "--add", "--cacheinfo", "100644", blob, "session.json")
        tree = git(repo, "write-tree")
        msg = "Close" if closing else "Open"
        commit = git(repo, "commit-tree", tree, "-p", base, "-m", msg + " temporary Yuntu demo")
        git(repo, "push", "-q", remote, commit + ":refs/heads/" + BRANCH)


def announce(folder, metadata):
    for remote in (REMOTE, SSH):
        try:
            update(folder, remote, metadata)
            return remote
        except ERRORS:
            continue
    return None
