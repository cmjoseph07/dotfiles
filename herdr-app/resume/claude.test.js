import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { PROGRAMS_OF_THE_SYSTEM_ALONE, seeThatNothingOfTheOwnersIsHandedOn } from "./nobody.fixture.js";

const HOOK = fileURLToPath(new URL("./claude.py", import.meta.url));
const ID = "0b9f6d5e-1c2d-4e3f-8a9b-0c1d2e3f4a5b";

const STAND_IN_FOR_CLAUDE = `
import json, os, pty, subprocess, sys
command, given, has_terminal = sys.argv[1:]
def claude():
    hook_without_a_terminal = subprocess.run(["/bin/sh", "-c", command], input=given.encode(), start_new_session=True, stdout=2)
    os._exit(hook_without_a_terminal.returncode)
if has_terminal == "false":
    os.setsid()
    claude()
pid, terminal = pty.fork()
if pid == 0:
    claude()
told = b""
while True:
    try:
        more = os.read(terminal, 9999)
    except OSError:
        break
    if not more:
        break
    told += more
print(json.dumps([pid, os.waitpid(pid, 0)[1], told.decode()]))
`;

function whatTheTerminalIsTold(event, { terminal = true, ...given } = {}) {
  const input = JSON.stringify({ session_id: ID, transcript_path: "/no/such/file.jsonl", cwd: "/", ...event });
  const env = { ...process.env, OSC7577_TOKEN: "a-token", CLAUDE_CODE_ENTRYPOINT: "cli", ...given };
  const run = spawnSync("python3", ["-I", "-c", STAND_IN_FOR_CLAUDE, `exec python3 -I '${HOOK}'`, input, String(terminal)], { env, encoding: "utf8" });
  assert.equal(run.stderr, "");
  if (!terminal) return { status: run.status, text: run.stdout };
  const [claude, status, text] = JSON.parse(run.stdout);
  return { claude, status, text };
}

test("a program of these tests that is handed the variables of this process gets none of the owner's but those that the tests need, a home of nobody, the system's programs alone and a proxy that nothing listens at", seeThatNothingOfTheOwnersIsHandedOn);

const prompt = { hook_event_name: "UserPromptSubmit", prompt: "hello" };
const startBy = (source) => ({ hook_event_name: "SessionStart", source });

function wordsOfSealedNote({ claude, status, text }) {
  assert.equal(status, 0);
  const [, note, pid, time, argv, seal] = text.match(/^\u001b\]7577;(pid=(\d+):time=(\d+):argv=([^:]+)):mac=([0-9a-f]{64})\u001b\\$/) ?? assert.fail(JSON.stringify(text));
  assert.equal(Number(pid), claude);
  assert.ok(Math.abs(Date.now() / 1000 - time) < 5);
  assert.equal(seal, createHash("sha256").update(`${note}:a-token`).digest("hex"));
  return argv.split(",").map((word) => Buffer.from(word, "base64").toString());
}

test("a session with nothing asked in it yet starts again as a new one, as Claude Code cannot go on with it", () => {
  for (const source of ["startup", "fork"]) assert.deepEqual(wordsOfSealedNote(whatTheTerminalIsTold(startBy(source))), ["claude"], source);
});

test("every other session is told of by its id", () => {
  const events = {
    "at a prompt": prompt,
    "after /clear": startBy("clear"),
    "after /compact": startBy("compact"),
    "opened from another folder, where its file is not at the place that Claude Code names": startBy("resume"),
    "made by /branch, whose file is there from the start": { ...startBy("fork"), transcript_path: HOOK },
  };
  for (const [name, event] of Object.entries(events)) assert.deepEqual(wordsOfSealedNote(whatTheTerminalIsTold(event)), ["python3", "-I", HOOK, ID], name);
});

test("nothing is told in a terminal that is not Herdr's, nor of a Claude Code that nobody sits at", () => {
  const environments = {
    "a terminal that is not Herdr's": { OSC7577_TOKEN: undefined },
    "claude -p": { CLAUDE_CODE_ENTRYPOINT: "sdk-cli" },
    "a program by the SDK": { CLAUDE_CODE_ENTRYPOINT: "sdk-py" },
    "a session in the background, which outlives the one that shows it": { CLAUDE_JOB_DIR: "/a/job" },
  };
  for (const [name, environment] of Object.entries(environments)) {
    const { status, text } = whatTheTerminalIsTold(prompt, environment);
    assert.deepEqual({ status, text }, { status: 0, text: "" }, name);
  }
  assert.deepEqual(whatTheTerminalIsTold(prompt, { terminal: false }), { status: 0, text: "" });
});

function accountThatStartsBy(words) {
  const home = mkdtempSync(join(tmpdir(), "herdr-resume-"));
  try {
    writeFileSync(join(home, "claude"), '#!/bin/sh\nprintf %s "${CLAUDE_CONFIG_DIR-the first}"\n', { mode: 0o755 });
    const { status, stdout, stderr } = spawnSync(words[0], words.slice(1), { env: { ...process.env, HOME: home, PATH: `${home}:${PROGRAMS_OF_THE_SYSTEM_ALONE}` }, encoding: "utf8" });
    assert.deepEqual([status, stderr], [0, ""]);
    return stdout;
  } finally {
    rmSync(home, { recursive: true, force: true });
  }
}

test("a session starts again on the account it was on, with something asked in it or not", () => {
  const accounts = [["the first", undefined], ["the first", ""], ["/home/some one/.claude-2", "/home/some one/.claude-2"]];
  for (const [account, CLAUDE_CONFIG_DIR] of accounts) {
    for (const event of [prompt, startBy("startup")]) {
      const words = wordsOfSealedNote(whatTheTerminalIsTold(event, { CLAUDE_CONFIG_DIR }));
      assert.equal(accountThatStartsBy(words), account, event.hook_event_name);
    }
  }
});

function whatStarts({ told, sessions, jobs = {}, place = ".claude", CLAUDE_CONFIG_DIR = false }) {
  const homeLikeAPattern = mkdtempSync(join(tmpdir(), "herdr-[resume]-"));
  const bin = join(homeLikeAPattern, "bin"), claude = join(homeLikeAPattern, place);
  const write = (folder, name, lines) => {
    mkdirSync(join(claude, folder), { recursive: true });
    writeFileSync(join(claude, folder, name), lines.map((line) => (typeof line === "string" ? line : JSON.stringify(line)) + "\n").join(""));
  };
  try {
    mkdirSync(bin);
    writeFileSync(join(bin, "claude"), '#!/bin/sh\nprintf "%s|" "$@" "$PWD"\n', { mode: 0o755 });
    for (const [id, lines] of Object.entries(sessions)) write(`projects/-of-${id}`, `${id}.jsonl`, lines);
    for (const [id, state] of Object.entries(jobs)) write(`jobs/${id}`, "state.json", [state]);
    const env = { ...process.env, HOME: homeLikeAPattern, PATH: `${bin}:${PROGRAMS_OF_THE_SYSTEM_ALONE}`, ...(CLAUDE_CONFIG_DIR && { CLAUDE_CONFIG_DIR: claude }) };
    const { status, stdout, stderr } = spawnSync("python3", ["-I", HOOK, told], { cwd: "/", env, encoding: "utf8" });
    assert.deepEqual([status, stderr], [0, ""]);
    return stdout;
  } finally {
    rmSync(homeLikeAPattern, { recursive: true, force: true });
  }
}

test("Claude Code goes on with the session that was told, or with the one that it went on as in the background", () => {
  const [one, two, three] = ["one-of-them", "two-of-them", "three-of-them"];
  const asked = { parentUuid: null, isSidechain: false, type: "user", message: { content: 'what does "continued-in" mean?' } }, title = { type: "ai-title", aiTitle: "A word" };
  const wentOnAs = (id) => ({ type: "continued-in", continuedInSessionId: id });
  const job = (id) => ({ sessionId: two, resumeSessionId: id });
  const cases = [
    ["its file is gone", one, {}],
    ["it never went on as another", one, { [one]: [asked] }],
    ["it went on once", two, { [one]: [asked, wentOnAs(two)], [two]: [asked, asked] }],
    ["it went on twice", three, { [one]: [asked, wentOnAs(two), { type: "last-prompt", lastPrompt: asked.message.content }], [two]: [asked, wentOnAs(three)], [three]: [asked] }],
    ["the new one has no file yet", one, { [one]: [asked, wentOnAs(two)] }],
    ["the new one has no more than its title, as nothing was asked in it", one, { [one]: [asked, wentOnAs(two)], [two]: [title] }],
    ["something was asked in the old one after it went on", one, { [one]: [asked, wentOnAs(two), asked], [two]: [asked] }],
    ["cleared in the background", three, { [one]: [asked, wentOnAs(two)], [two]: [asked], [three]: [asked] }, { "two-of-t": job(three) }],
    ["cleared in the background with nothing asked since", two, { [one]: [asked, wentOnAs(two)], [two]: [asked] }, { "two-of-t": job(three) }],
    ["in the background and never cleared", two, { [one]: [asked, wentOnAs(two)], [two]: [asked] }, { "two-of-t": job(two) }],
    ["its file is newer than its job", three, { [one]: [asked, wentOnAs(two)], [two]: [asked, wentOnAs(three)], [three]: [asked] }, { "two-of-t": job(two) }],
    ["opened again by /resume after its job was cleared", one, { [one]: [asked], [three]: [asked] }, { "one-of-t": job(three) }],
    ["two that name each other", two, { [one]: [asked, wentOnAs(two)], [two]: [asked, wentOnAs(one)] }],
    ["a job that was cut off", two, { [one]: [asked, wentOnAs(two)], [two]: [asked] }, { "two-of-t": "{" }],
    ["a file that was cut off", one, { [one]: [asked, '{"type":"continued-in","contin'], [two]: [asked] }],
    ["an id of another kind", one, { [one]: [asked, { type: "continued-in", continuedInSessionId: { id: two } }], [two]: [asked] }],
    ["no id where one was", one, { [one]: [asked, { type: "continued-in" }], [two]: [asked] }],
  ];
  for (const [name, id, sessions, jobs] of cases) assert.equal(whatStarts({ told: one, sessions, jobs }), `--resume|${id}|/|`, name);
  const elsewhere = { place: "elsewhere", CLAUDE_CONFIG_DIR: true };
  assert.equal(whatStarts({ told: one, sessions: { [one]: [asked, wentOnAs(two)], [two]: [asked] }, ...elsewhere }), `--resume|${two}|/|`);
  assert.equal(whatStarts({ told: one, sessions: { [one]: [asked, wentOnAs(two)], [two]: [asked], [three]: [asked] }, jobs: { "two-of-t": job(three) }, ...elsewhere }), `--resume|${three}|/|`);
});
