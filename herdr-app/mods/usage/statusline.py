"""The status line of Claude Code on a Windows PC, where bootstrap-wsl.sh puts it. Claude Code hands it what it hands
nothing else, so it writes the two feeds of Herdr's sidebar: how full the context of this terminal's session is, and how
much of your limits is used. Then it prints the model, the agent when one is named, the effort, the context used, and the
week's limit used with its reset. With `-` it prints its input in place of that, for a status line of your own to read.
Whatever it met, it ends well.

The Mac's own, ~/.claude/statusline.sh, does the same and is not in this repo. The tests of mods/usage and
mods/agents-context hold both to the same rules."""

import json
import os
import re
import sys
import time
from contextlib import suppress

CACHE = os.path.expanduser("~/.cache")
DAY = 24 * 3600
# A terminal's id and a session's become the names of files.
PLAIN = re.compile(r"[A-Za-z0-9_-]{1,64}")
# What a terminal takes for the start of a command is no part of a name.
CONTROL = re.compile(r"[\x00-\x1f\x7f-\x9f]")
ACCOUNT = re.compile(r"[A-Za-z0-9][A-Za-z0-9._+-]{0,63}")


def part(given, name):
    """The object of that name, and one with nothing in it where there is none."""
    value = given.get(name)
    return value if isinstance(value, dict) else {}


def is_number(value):
    return type(value) in (int, float)


def write(path, values):
    """In one go, as a reader may come at any time, and by a file of this run's own, as another writer may too."""
    folder, name = os.path.split(path)
    new = f"{folder}/.{name}.{os.getpid()}"
    with open(new, "w", encoding="utf-8") as file:
        file.write(json.dumps(values, separators=(",", ":")) + "\n")
    os.replace(new, path)


def tidy(folder, days, start=""):
    """Makes the folder, and drops the files in it that are older than this: what is gone, or a killed run left."""
    os.makedirs(folder, exist_ok=True)
    for name in os.listdir(folder):
        path = f"{folder}/{name}"
        with suppress(OSError):
            if name.startswith(start) and os.path.isfile(path) and time.time() - os.path.getmtime(path) > days * DAY:
                os.unlink(path)


def now():
    return int(time.time() * 1000)


def account():
    with suppress(OSError, ValueError, AttributeError):
        folder = os.environ.get("CLAUDE_CONFIG_DIR") or os.path.expanduser("~")
        with open(f"{folder}/.claude.json", encoding="utf-8") as file:
            email = part(json.load(file), "oauthAccount").get("emailAddress")
        name = email.split("@")[0] if isinstance(email, str) else ""
        return name if ACCOUNT.fullmatch(name) else None


def write_context(given):
    """Input that cannot say how full the session is removes the feed: no number beats a stale one."""
    terminal = os.environ.get("HC_TERMINAL_ID", "")
    if not PLAIN.fullmatch(terminal):
        return
    folder = f"{CACHE}/herdr-context"
    tidy(folder, 8)
    path = f"{folder}/{terminal}.json"
    if given is None or not isinstance(given.get("context_window") or {}, dict):
        with suppress(FileNotFoundError):
            os.unlink(path)
        return
    context, model = part(given, "context_window"), part(given, "model")
    used = part(context, "current_usage")
    parts = ("input_tokens", "cache_creation_input_tokens", "cache_read_input_tokens")
    write(path, {
        "used_percentage": context.get("used_percentage"),
        "tokens": sum(used[name] for name in parts if is_number(used.get(name))) if used else None,
        "window": context.get("context_window_size"),
        "model": model.get("display_name") or model.get("id"),
        "effort": part(given, "effort").get("level"),
        "account": account(),
        "written_at": now(),
    })


def write_limits(given):
    """Claude Code hands every run the limits of the session's last answer, an idle session's redraw among them, days
    old by then. So the time each session has waited on the API is kept, which rises with an answer and with nothing
    else, and the limits are written when it has risen. A session seen for the first time writes nothing: when it last
    heard is not known. Which reading counts is for the reader to judge."""
    session, waited = given.get("session_id"), part(given, "cost").get("total_api_duration_ms")
    if not isinstance(session, str) or not PLAIN.fullmatch(session) or not is_number(waited):
        return
    folder = f"{CACHE}/herdr-usage"
    tidy(f"{folder}/seen", 8)
    seen = f"{folder}/seen/{session}"
    try:
        with open(seen, encoding="utf-8") as file:
            last = float(file.read())
    except (FileNotFoundError, ValueError):
        last = None
    if waited == last:
        return
    write(seen, waited)
    limits = part(given, "rate_limits")
    if last is not None and waited > last and limits:
        tidy(folder, 1, ".limits.")
        named = account()
        write(f"{folder}/limits{f'-{named}' if named else ''}.json", {"rate_limits": limits, "written_at": now()})


def line(given):
    """The colors are the terminal's own, by their names: magenta for the names, and for a percent green, yellow from 70
    and red from 90, as in the sidebar. The reset is a local time and not the time left, which would go stale while a
    session is idle and draws no new line."""

    def name(owner, *keys):
        found = (owner.get(key) for key in keys)
        return next(filter(None, (CONTROL.sub("", text) for text in found if isinstance(text, str))), "")

    def paint(code, text):
        return f"\x1b[{code}m{text}\x1b[0m"

    def percent(value):
        whole = int(value + 0.5)
        return paint(31 if whole >= 90 else 33 if whole >= 70 else 32, f"{whole}%")

    agent, effort = name(part(given, "agent"), "name"), name(part(given, "effort"), "level")
    model = name(part(given, "model"), "display_name", "id") or "?"
    shown = [paint(35, model + (agent and f" ({agent})") + (effort and f" | {effort}"))]
    used, week = part(given, "context_window").get("used_percentage"), part(part(given, "rate_limits"), "seven_day")
    if is_number(used):
        shown.append(f"ctx {percent(used)}")
    if is_number(week.get("used_percentage")):
        resets = week.get("resets_at")
        when = time.strftime(" resets %a %H:%M", time.localtime(resets)) if is_number(resets) else ""
        shown.append(f"7d {percent(week['used_percentage'])}{when}")
    return " | ".join(shown)


def main():
    os.umask(0o077)
    data = sys.stdin.buffer.read()
    given, shown = None, b""
    with suppress(ValueError):
        given = json.loads(data)
    if not isinstance(given, dict):
        given = None
    if sys.argv[1:] == ["-"]:
        shown = data
    elif given is not None:
        with suppress(Exception):
            shown = line(given).encode()
    # Closed at once, so a status line that reads it draws while the feeds are written.
    with suppress(BrokenPipeError), open(1, "wb") as out:
        out.write(shown)
    for write_feed in (write_context, write_limits):
        with suppress(Exception):
            write_feed(given)


main()
