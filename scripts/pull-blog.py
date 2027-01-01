"""Installed separately on the web host. Never execute code from the delivery branch."""

import ctypes
import fcntl
import os
from pathlib import Path
import re
import shutil
import subprocess
import sys
import tempfile
from datetime import datetime, timezone

REPO = "https://github.com/selluxhenner/school-companion-website.git"
ROOT = Path("/var/www/schoolcompanion")
STATE = Path.home() / ".local/share/sc-blog"
BRANCH = "static-live"
PREVIOUS = ROOT.with_name("schoolcompanion.blog-previous")


def git(*args):
    return subprocess.check_output(
        ["git", *args], text=True, timeout=60, env={**os.environ, "GIT_TERMINAL_PROMPT": "0"}
    ).strip()


def exchange(a, b):
    # Linux RENAME_EXCHANGE keeps the document root continuously available.
    rename = ctypes.CDLL(None, use_errno=True).renameat2
    if rename(-100, os.fsencode(a), -100, os.fsencode(b), 2):
        raise OSError(ctypes.get_errno(), "Cannot exchange release directories")


def log(message):
    with (STATE / "deploy.log").open("a") as out:
        print(datetime.now(timezone.utc).isoformat(), message, file=out)


def validate(stage, source):
    if not re.fullmatch("[0-9a-f]{40}", source):
        raise ValueError("Invalid source revision")
    if any(p.is_symlink() or p.name.startswith(".") for p in stage.rglob("*")):
        raise ValueError("Hidden files or symbolic links")
    for old in ROOT.rglob("index.html"):
        new = stage / old.relative_to(ROOT)
        if not new.is_file() or not new.stat().st_size:
            raise ValueError(f"Missing live route {old}")
    if not (stage / "sitemap.xml").is_file() or not (stage / "blog/index.html").is_file():
        raise ValueError("Missing sitemap or blog")


def check_live():
    pages = [ROOT / "blog/index.html", *sorted((ROOT / "blog").glob("*/index.html"))]
    for path in [*pages, ROOT / "deployment.txt"]:
        url = "https://schoolcompanion.ch/" + str(path.relative_to(ROOT)).removesuffix("index.html")
        data = subprocess.check_output(["curl", "-fsS", "--max-time", "10", "--compressed", url])
        if data != path.read_bytes():
            raise ValueError(f"Live response mismatch at {url}")


def deploy():
    if (STATE / "paused").exists():
        return
    refs = {ref: sha for sha, ref in (line.split() for line in git(
        "ls-remote", REPO, "refs/heads/main", f"refs/heads/{BRANCH}"
    ).splitlines())}
    tip = refs.get(f"refs/heads/{BRANCH}")
    if not tip:
        return
    marker = STATE / "handled"
    if marker.exists() and marker.read_text() == tip:
        return
    with tempfile.TemporaryDirectory(dir=ROOT.parent, prefix=".sc-blog-") as tmp:
        stage = Path(tmp) / "site"
        git("clone", "--quiet", "--depth=1", "--single-branch", "--branch", BRANCH, REPO, str(stage))
        if git("-C", str(stage), "rev-parse", "HEAD") != tip:
            return
        shutil.rmtree(stage / ".git")
        if (stage / "deployment.txt").is_symlink():
            raise ValueError("Unsafe marker")
        source = (stage / "deployment.txt").read_text().strip()
        validate(stage, source)
        if source != refs["refs/heads/main"] or source != git("ls-remote", REPO, "refs/heads/main").split()[0]:
            log(f"Skipped superseded build {source}")
            marker.write_text(tip)
            return
        exchange(ROOT, stage)
        try:
            check_live()
        except Exception:
            exchange(ROOT, stage)
            marker.write_text(tip)
            log(f"Rolled back {source}")
            raise
        if PREVIOUS.exists():
            shutil.rmtree(PREVIOUS)
        stage.rename(PREVIOUS)
        marker.write_text(tip)
        log(f"Activated {source}")


if __name__ == "__main__":
    os.umask(0o022)
    with (STATE / "lock").open("a") as lock:
        try:
            fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)
        except BlockingIOError:
            sys.exit(0)
        try:
            if sys.argv[1:] == ["rollback"]:
                if not PREVIOUS.is_dir():
                    sys.exit("No previous release")
                (STATE / "paused").touch()
                exchange(ROOT, PREVIOUS)
                log("Manual rollback, deployment paused")
            else:
                deploy()
        except Exception as error:
            log(str(error))
            raise
