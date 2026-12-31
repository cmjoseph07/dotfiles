import base64
import contextlib
import glob
import hashlib
import json
import os
import subprocess
import sys
import time


def terminal_of(process):
    ps = subprocess.run(["ps", "-o", "tty=", "-p", str(process)], stdout=subprocess.PIPE, encoding="ascii")
    return ps.stdout.strip(" ?\n")


def nobody_sits_at_it():
    run_by_a_program = os.environ.get("CLAUDE_CODE_ENTRYPOINT", "").startswith("sdk")
    in_the_background = os.environ.get("CLAUDE_JOB_DIR")
    return run_by_a_program or in_the_background


def nothing_asked_yet(given):
    return given.get("source") in ("startup", "fork") and not os.path.exists(given["transcript_path"])


def on_the_same_account(argv):
    claude_home = os.environ.get("CLAUDE_CONFIG_DIR")
    return ["env", f"CLAUDE_CONFIG_DIR={claude_home}", *argv] if claude_home else argv


def tell_terminal_how_to_start_it_again(given):
    herdr_token = os.environ.get("OSC7577_TOKEN")
    claude = os.getppid()
    terminal = terminal_of(claude)
    if not herdr_token or not terminal or nobody_sits_at_it():
        return
    argv = ["claude"] if nothing_asked_yet(given) else ["python3", "-I", __file__, given["session_id"]]
    words = ",".join(base64.b64encode(word.encode()).decode() for word in on_the_same_account(argv))
    note = f"pid={claude}:time={int(time.time())}:argv={words}"
    seal = hashlib.sha256(f"{note}:{herdr_token}".encode()).hexdigest()
    whole_in_one_write = f"\033]7577;{note}:mac={seal}\033\\".encode()
    os.write(os.open(f"/dev/{terminal}", os.O_WRONLY | os.O_NOCTTY), whole_in_one_write)


def id_after_clear_in_the_background(claude_home, session):
    with open(f"{claude_home}/jobs/{session[:8]}/state.json", "rb") as file:
        return json.load(file).get("resumeSessionId")


def asked_and_went_on_as(transcript):
    asked, went_on_as = False, None
    with open(transcript, "rb") as file:
        for line in file:
            if b'"continued-in"' in line:
                went_on_as = json.loads(line).get("continuedInSessionId")
            elif b'"type":"user"' in line:
                asked, went_on_as = True, None
    return asked, went_on_as


def ids_it_went_on_under(told):
    claude_home = os.environ.get("CLAUDE_CONFIG_DIR") or os.path.expanduser("~/.claude")
    transcripts = glob.glob(f"{glob.escape(claude_home)}/projects/*/*.jsonl")
    unread = {os.path.basename(path)[: -len(".jsonl")]: path for path in transcripts}
    session = told
    while session in unread:
        asked, went_on_as = asked_and_went_on_as(unread.pop(session))
        if asked:
            yield session
        if not went_on_as and session != told:
            went_on_as = id_after_clear_in_the_background(claude_home, session)
        session = went_on_as


def go_on_with(told):
    newest = told
    claude_may_write_its_files_another_way = contextlib.suppress(Exception)
    with claude_may_write_its_files_another_way:
        for newest in ids_it_went_on_under(told):
            pass
    os.execvp("claude", ["claude", "--resume", newest])


if len(sys.argv) > 1:
    go_on_with(sys.argv[1])
tell_terminal_how_to_start_it_again(json.load(sys.stdin))
