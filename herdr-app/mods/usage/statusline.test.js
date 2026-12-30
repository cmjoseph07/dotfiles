// The writer's side of the limits feed: what a status line writes of it, and when, by each of the two that do. And the line.
// And what bootstrap-wsl.sh does with the settings of Claude Code to have it there.
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { closeSync, existsSync, mkdirSync, mkdtempSync, openSync, readFileSync, readdirSync, readlinkSync, rmSync, statSync, symlinkSync, utimesSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import fixture from "./statusline.fixture.js";
import writers, { OURS } from "./writers.fixture.js";
import { judge } from "./model.js";

// A writer stamps a write by the real clock, and the judge holds a reading until 8 days past its reset, so the
// limits a session hands over here reset after this run, as a session's do, and not on the fixture's day.
const HOUR = 3600;
const resets = Math.floor(Date.now() / 1000);
const limits = (week) => ({
  five_hour: { ...fixture.rate_limits.five_hour, resets_at: resets + 5 * HOUR },
  seven_day: { ...fixture.rate_limits.seven_day, used_percentage: week, resets_at: resets + 7 * 24 * HOUR },
});
// What a session hands its status line: its id, the time it has spent waiting on the API, and the limits it last got.
const input = (session, apiMs, week) => JSON.stringify({ session_id: session, cost: { total_api_duration_ms: apiMs }, rate_limits: limits(week) });

/** A home of its own for a writer, with `run` to hand it an input and `fed` to read the feed back. */
function scratch(writer, body) {
  const home = mkdtempSync(join(tmpdir(), "herdr-usage-"));
  const dir = join(home, ".cache/herdr-usage");
  const run = (text, ...args) => writer.run(text, { HOME: home, HC_TERMINAL_ID: "", TZ: "EST5" }, args);
  const fed = () => (existsSync(join(dir, "limits.json")) ? JSON.parse(readFileSync(join(dir, "limits.json"), "utf8")) : null);
  try {
    body({ home, dir, run, fed });
  } finally {
    rmSync(home, { recursive: true, force: true });
  }
}

/** One case for each writer, in a home of its own. */
const each = (title, body) => { for (const writer of writers) test(`${writer.name}: ${title}`, { skip: writer.skip }, () => scratch(writer, body)); };

each("a session writes its limits once it has heard from the API since its status line last ran", ({ run, fed }) => {
  const before = Date.now();
  run(input("s1", 0, 20));
  run(input("s1", 1500, 21));
  assert.deepEqual(fed().rate_limits, limits(21));
  assert.ok(fed().written_at >= before && fed().written_at <= Date.now());
});

// Seen on 2026-12-08: a session idle since the day before redrew its status line and wrote the 82% it last got
// over the 14% of the sessions at work, and the readout took the higher one.
each("an idle session that reruns its status line leaves the feed as another session wrote it", ({ run, fed }) => {
  run(input("idle", 0, 82));
  run(input("idle", 1500, 82));
  run(input("busy", 0, 14));
  run(input("busy", 900, 14));
  const written = fed();
  assert.deepEqual(written.rate_limits, limits(14));
  run(input("idle", 1500, 82));
  run(input("idle", 1500, 82));
  assert.deepEqual(fed(), written);
  // And it writes again when it is back at work.
  run(input("idle", 2100, 15));
  assert.deepEqual(fed().rate_limits, limits(15));
});

// The writer and the judge together, as the readout runs them: the feed read after every run of the script.
each("the readout holds a busy session's 14% through an idle session's redraw of 82%", ({ dir, run }) => {
  let held = {};
  const read = (text) => {
    run(text);
    const feed = join(dir, "limits.json");
    if (existsSync(feed)) held = judge(held, readFileSync(feed, "utf8"), Date.now());
    return held.seven_day?.percent;
  };
  read(input("idle", 0, 82));
  assert.equal(read(input("idle", 1500, 82)), 82);
  read(input("busy", 0, 14));
  assert.equal(read(input("busy", 900, 14)), 14);
  assert.equal(read(input("idle", 1500, 82)), 14);
  assert.equal(read(input("idle", 1500, 82)), 14);
});

each("a session seen for the first time writes nothing: when it last heard from the API is not known", ({ run, fed }) => {
  run(input("s1", 409_786, 82));
  assert.equal(fed(), null);
  run(input("s1", 409_786, 82));
  assert.equal(fed(), null);
});

// A time that falls is no answer: the session has the limits of its last one still, however old.
each("a session whose time with the API falls back writes nothing then, and writes at its next answer", ({ run, fed }) => {
  run(input("idle", 0, 82));
  run(input("idle", 1500, 82));
  run(input("busy", 0, 14));
  run(input("busy", 900, 14));
  const written = fed();
  assert.deepEqual(written.rate_limits, limits(14));
  run(input("idle", 0, 82));
  assert.deepEqual(fed(), written);
  run(input("idle", 0, 82));
  assert.deepEqual(fed(), written);
  run(input("idle", 700, 22));
  assert.deepEqual(fed().rate_limits, limits(22));
});

each("an answer that names no limits is still remembered, so a later rerun with the same time writes nothing", ({ run, fed }) => {
  run(input("s1", 0, 20));
  run(JSON.stringify({ session_id: "s1", cost: { total_api_duration_ms: 1500 } }));
  run(input("s1", 1500, 82));
  assert.equal(fed(), null);
});

each("an input with no plain session id, or no time with the API, writes nothing and keeps nothing", ({ home, dir, run, fed }) => {
  const twice = (make) => { run(make(0)); run(make(1500)); };
  for (const session of ["../../escaped", "a/b", "", "x".repeat(65), 7, null, ".hidden"]) twice((ms) => input(session, ms, 20));
  twice((ms) => JSON.stringify({ session_id: "s1", cost: { total_api_duration_ms: String(ms) }, rate_limits: limits(20) }));
  twice(() => JSON.stringify({ session_id: "s1", rate_limits: limits(20) }));
  twice((ms) => `${input("s1", ms, 20)} ${input("s1", ms, 20)}`);
  twice(() => "not json");
  assert.equal(fed(), null);
  assert.deepEqual(existsSync(join(dir, "seen")) ? readdirSync(join(dir, "seen")) : [], []);
  assert.equal(existsSync(join(home, ".cache/escaped")), false);
});

each("what is remembered of a session goes 8 days after it was written, and no temp file is left", ({ dir, run }) => {
  mkdirSync(join(dir, "seen"), { recursive: true });
  const old = (Date.now() - 8 * 24 * 3600 * 1000 - 120_000) / 1000, recent = (Date.now() - 7 * 24 * 3600 * 1000) / 1000;
  for (const [name, at] of [["gone", old], ["kept", recent]]) {
    writeFileSync(join(dir, "seen", name), "1500\n");
    utimesSync(join(dir, "seen", name), at, at);
  }
  run(input("s1", 0, 20));
  run(input("s1", 1500, 20));
  assert.deepEqual(readdirSync(join(dir, "seen")).sort(), ["kept", "s1"]);
  assert.deepEqual(readdirSync(dir).sort(), ["limits.json", "seen"]);
});

each("the temp file of a run that was killed goes after a day", ({ dir, run }) => {
  mkdirSync(dir, { recursive: true });
  for (const [name, hours] of [[".limits.gone", 25], [".limits.kept", 23]]) {
    writeFileSync(join(dir, name), "");
    utimesSync(join(dir, name), Date.now() / 1000 - hours * HOUR, Date.now() / 1000 - hours * HOUR);
  }
  run(input("s1", 0, 20));
  run(input("s1", 1500, 20));
  assert.deepEqual(readdirSync(dir).sort(), [".limits.kept", "limits.json", "seen"]);
});

each("the feed is replaced and not written over, so a reader has the one from before or the new one", ({ dir, run, fed }) => {
  run(input("s1", 0, 20));
  run(input("s1", 1500, 21));
  const reader = openSync(join(dir, "limits.json"));
  run(input("s1", 2100, 22));
  assert.deepEqual(JSON.parse(readFileSync(reader, "utf8")).rate_limits, limits(21));
  closeSync(reader);
  assert.deepEqual(fed().rate_limits, limits(22));
});

each("the line names the model, the agent and the effort, then the context and the week's limit with its reset", ({ run }) => {
  const names = (text) => `\u001b[35m${text}\u001b[0m`;
  const percent = (color, n) => `\u001b[${color}m${n}%\u001b[0m`;
  const model = { id: "claude-opus-5-6", display_name: "Opus 5.6" };
  const week = (used_percentage, resets_at) => ({ five_hour: { used_percentage: 99, resets_at }, seven_day: { used_percentage, resets_at } });
  for (const [given, line] of [
    [{}, names("?")],
    [{ model }, names("Opus 5.6")],
    // No name is taken for a command of the terminal's.
    [{ model: { ...model, display_name: "\u0007" }, agent: { name: "re\u001b[31mview\u009b" }, effort: { level: "max" } }, names("claude-opus-5-6 (re[31mview) | max")],
    [{ model, context_window: { used_percentage: 69.4 }, rate_limits: week(69.5, 1796205600) }, `${names("Opus 5.6")} | ctx ${percent(32, 69)} | 7d ${percent(33, 70)} resets Wed 05:00`],
    [{ model, context_window: { used_percentage: 89.5 }, rate_limits: week(0) }, `${names("Opus 5.6")} | ctx ${percent(31, 90)} | 7d ${percent(32, 0)}`],
    [{ model: "x", agent: 7, effort: [], context_window: { used_percentage: null }, rate_limits: { seven_day: null } }, names("?")],
  ]) assert.equal(run(JSON.stringify(given)).stdout.toString(), line);
  for (const text of ["", "not json", "[]", "{} {}"]) assert.equal(run(text).stdout.toString(), "");
});

test("with - statusline.py prints its input and no more, letter for letter, and it ends well whatever that is", { skip: OURS.skip }, () => {
  scratch(OURS, ({ run }) => {
    for (const text of [input("s1", 0, 20), "", "not json", "[]", '{"cost":7}', '{"rate_limits":{"seven_day":{"used_percentage":1,"resets_at":1e300}}}', Buffer.from([0xff, 0x00, 0x0a])]) {
      const [alone, between] = [run(text), run(text, "-")];
      assert.deepEqual([alone.status, alone.stderr.toString()], [0, ""]);
      assert.deepEqual([between.status, between.stdout, between.stderr.toString()], [0, Buffer.from(text), ""]);
    }
  });
});

test("statusline.py before a status line that reads nothing writes the feed all the same, for its owner alone to read", { skip: OURS.skip }, () => {
  scratch(OURS, ({ home, dir, fed }) => {
    const file = fileURLToPath(new URL("./statusline.py", import.meta.url));
    for (const ms of [0, 1500]) {
      const { status, stdout, stderr } = spawnSync("/bin/sh", ["-c", 'python3 -I "$1" - | {\necho mine; exit 3\n}', "sh", file], { input: input("s1", ms, 21), env: { ...process.env, HOME: home }, encoding: "utf8" });
      assert.deepEqual([status, stdout, stderr], [3, "mine\n", ""]);
    }
    assert.deepEqual(fed().rate_limits, limits(21));
    assert.deepEqual([dir, join(dir, "seen"), join(dir, "limits.json"), join(dir, "seen/s1")].map((path) => (statSync(path).mode & 0o777).toString(8)), ["700", "700", "600", "600"]);
  });
});

const ROOT = fileURLToPath(new URL("../../../", import.meta.url));

/** A home whose Claude Code has these settings, and none where they are null, with the script's function to run on them. */
function claudes(settings, body) {
  const home = mkdtempSync(join(tmpdir(), "herdr-usage-"));
  const folder = join(home, ".claude"), path = join(folder, "settings.json");
  const statusLine = (more, dots, at) => spawnSync("bash", ["-c", `eval "$(sed -n '/^status_line() {/,/^}/p' "$1")"; claude=$2 dots=$3; status_line $4`, "bash", join(ROOT, "bootstrap-wsl.sh"), at, dots, more], { encoding: "utf8" });
  const text = () => readFileSync(path, "utf8");
  // As Claude Code runs it.
  const drawn = (command) => {
    const { status, stdout, stderr } = spawnSync("/bin/sh", ["-c", command ?? JSON.parse(text()).statusLine.command], { input: input("s1", 5, 21), env: { ...process.env, HOME: home, HC_TERMINAL_ID: "t9" }, encoding: "utf8" });
    return { status, stdout, stderr };
  };
  try {
    mkdirSync(folder);
    if (settings !== null) writeFileSync(path, settings, { mode: 0o600 });
    body({ home, folder, path, text, drawn, has: (at = path) => statusLine("", ROOT, at).stdout.trim(), put: (dots = ROOT) => statusLine("put", dots, path).status });
  } finally {
    rmSync(home, { recursive: true, force: true });
  }
}

test("the setup gives Claude Code the line where it has none, changes nothing else, and keeps the settings from before", { skip: OURS.skip }, () => {
  const settings = '{"model": "opus", "env": {"TOKEN": "\\u00e9\\ud83d"}, "statusLine": null}';
  claudes(settings, ({ home, folder, path, text, drawn, has, put }) => {
    assert.equal(has(), "none");
    assert.equal(put(), 0);
    assert.equal(has(), "ours");
    const { statusLine, ...others } = JSON.parse(text());
    assert.deepEqual(others, { model: "opus", env: { TOKEN: "\u00e9\ud83d" } });
    assert.equal(statusLine.type, "command");
    assert.deepEqual(readdirSync(folder).sort(), ["settings.json", "settings.json.before-ranch"]);
    assert.equal(readFileSync(`${path}.before-ranch`, "utf8"), settings);
    assert.deepEqual([path, `${path}.before-ranch`].map((file) => statSync(file).mode & 0o777), [0o600, 0o600]);
    const { status, stdout, stderr } = drawn();
    assert.deepEqual([status, stderr], [0, ""]);
    assert.match(stdout, /7d \u001b\[32m21%/);
    assert.deepEqual([".cache/herdr-context/t9.json", ".cache/herdr-usage/seen/s1"].map((file) => existsSync(join(home, file))), [true, true]);
  });
  claudes(null, ({ folder, path, has, put }) => {
    assert.deepEqual([has(), put(), has()], ["none", 0, "ours"]);
    assert.deepEqual([readdirSync(folder), statSync(path).mode & 0o777], [["settings.json"], 0o600]);
  });
});

test("the setup leaves a status line of the owner's as it was, behind this one, even where this one is gone", { skip: OURS.skip }, () => {
  for (const command of ["cat | wc -c", 'x=$(cat); echo "${#x} it\'s mine"; exit 3 # a comment', "# off: bash ~/mine.sh", "cat <<X\nmine\nX", "echo mine \\", "echo oops >&2; false"]) {
    claudes(JSON.stringify({ statusLine: { type: "command", command, padding: 2 } }), ({ home, text, drawn, has, put }) => {
      const alone = drawn(command);
      const dots = join(home, "dots's own"), mods = join(dots, "herdr-app/mods");
      mkdirSync(mods, { recursive: true });
      symlinkSync(join(ROOT, "herdr-app/mods/usage"), join(mods, "usage"));
      assert.deepEqual([has(), put(dots)], ["yours", 0]);
      assert.equal(JSON.parse(text()).statusLine.padding, 2);
      assert.deepEqual(drawn(), alone);
      assert.equal(readFileSync(join(home, ".cache/herdr-usage/seen/s1"), "utf8"), "5\n");
      rmSync(join(mods, "usage"));
      assert.deepEqual(drawn(), alone);
    });
  }
});

test("the setup run twice at once, or again, leaves the settings as the first one made them", { skip: OURS.skip }, () => {
  claudes(JSON.stringify({ statusLine: { type: "command", command: "echo mine" } }), ({ text, drawn, put }) => {
    put();
    const once = text();
    assert.deepEqual([put(), text()], [0, once]);
    assert.equal(drawn().stdout, "mine\n");
  });
});

test("the setup leaves settings alone that it cannot read, and those of Claude Code on Windows", { skip: OURS.skip }, () => {
  for (const settings of ['{"a": 1,}', "[]", "7", '{"statusLine": "x"}', '{"statusLine": {"command": 7}}', "", `{"a": ${"[".repeat(1e5)}`, '{"a": 1e999}']) {
    claudes(settings, ({ folder, text, has, put }) => {
      if (!settings.includes("e999")) assert.equal(has(), "unreadable");
      assert.deepEqual([put(), text(), readdirSync(folder)], [1, settings, ["settings.json"]]);
    });
  }
  claudes(null, ({ path, has, put }) => {
    assert.equal(has("/mnt/c/Users/Someone/.claude/settings.json"), "windows");
    symlinkSync("/mnt/c/Users/Someone/.claude/settings.json", path);
    assert.deepEqual([has(), put(), readlinkSync(path)], ["windows", 1, "/mnt/c/Users/Someone/.claude/settings.json"]);
  });
});

test("the setup follows a link to the settings and leaves it one", { skip: OURS.skip }, () => {
  claudes(null, ({ home, path, has, put }) => {
    writeFileSync(join(home, "shared.json"), "{}");
    symlinkSync("../shared.json", path);
    assert.deepEqual([put(), has(), readlinkSync(path)], [0, "ours", "../shared.json"]);
    assert.equal(readFileSync(join(home, "shared.json.before-ranch"), "utf8"), "{}");
  });
});
