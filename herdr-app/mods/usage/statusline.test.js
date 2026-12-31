// The writer's side of the limits feed: what a status line writes of it, and when, by each of the two that do. And the line.
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { closeSync, existsSync, mkdirSync, mkdtempSync, openSync, readFileSync, readdirSync, rmSync, statSync, utimesSync, writeFileSync } from "node:fs";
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
  const fed = (file = "limits.json") => (existsSync(join(dir, file)) ? JSON.parse(readFileSync(join(dir, file), "utf8")) : null);
  try {
    body({ home, dir, run, fed, writer });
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

const signedIn = (folder, emailAddress) => { mkdirSync(folder, { recursive: true }); writeFileSync(join(folder, ".claude.json"), JSON.stringify({ oauthAccount: { emailAddress } })); };
const feeds = (dir) => readdirSync(dir).filter((name) => name.startsWith("limits")).sort();

each("a session writes the limits feed of the account it is signed in to, and no other account's", ({ home, dir, run, fed, writer }) => {
  signedIn(home, "dana.w+ranch@example.com");
  signedIn(join(home, "second"), "lee@example.com");
  const second = (text) => writer.run(text, { HOME: home, HC_TERMINAL_ID: "", CLAUDE_CONFIG_DIR: join(home, "second") });
  run(input("s1", 0, 20));
  run(input("s1", 1500, 21));
  second(input("s2", 0, 60));
  second(input("s2", 900, 61));
  assert.deepEqual(feeds(dir), ["limits-dana.w+ranch.json", "limits-lee.json"]);
  assert.deepEqual([fed("limits-dana.w+ranch.json").rate_limits, fed("limits-lee.json").rate_limits], [limits(21), limits(61)]);
});

each("a session whose account has no plain name writes the feed of no account, and nothing outside the folder", ({ home, dir, run, fed }) => {
  let ms = 0;
  const answer = (week) => { run(input("s1", ms, week)); run(input("s1", ms += 1500, week)); ms += 1500; };
  for (const email of ["../../escaped@example.com", "@example.com", "a/b@example.com", ".hidden@example.com", "da\nna@example.com", `${"x".repeat(65)}@example.com`, 7, null]) {
    signedIn(home, email);
    answer(30);
    assert.deepEqual(feeds(dir), ["limits.json"], String(email));
  }
  for (const text of ["not json", "[]", '{"oauthAccount":7}']) {
    writeFileSync(join(home, ".claude.json"), text);
    answer(31);
    assert.deepEqual(feeds(dir), ["limits.json"], text);
  }
  assert.deepEqual(fed().rate_limits, limits(31));
  assert.deepEqual(readdirSync(join(home, ".cache")), ["herdr-usage"]);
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

each("the line names the model, the agent and the effort, then the context and each limit that it shows with its reset", ({ run, writer }) => {
  const names = (text) => `\u001b[35m${text}\u001b[0m`;
  const percent = (color, n) => `\u001b[${color}m${n}%\u001b[0m`;
  const model = { id: "claude-opus-5-6", display_name: "Opus 5.6" };
  const week = (used_percentage, resets_at) => ({ five_hour: { used_percentage: 99, resets_at }, seven_day: { used_percentage, resets_at } });
  const fiveHoursWhichTheMacsAloneShows = (reset = "") => (writer === OURS ? "" : ` | 5h ${percent(31, 99)}${reset}`);
  for (const [given, line] of [
    [{}, names("?")],
    [{ model }, names("Opus 5.6")],
    // No name is taken for a command of the terminal's.
    [{ model: { ...model, display_name: "\u0007" }, agent: { name: "re\u001b[31mview\u009b" }, effort: { level: "max" } }, names("claude-opus-5-6 (re[31mview) | max")],
    [{ model, context_window: { used_percentage: 69.4 }, rate_limits: week(69.5, 1796205600) }, `${names("Opus 5.6")} | ctx ${percent(32, 69)}${fiveHoursWhichTheMacsAloneShows(" resets 05:00")} | 7d ${percent(33, 70)} resets Wed 05:00`],
    [{ model, context_window: { used_percentage: 89.5 }, rate_limits: week(0) }, `${names("Opus 5.6")} | ctx ${percent(31, 90)}${fiveHoursWhichTheMacsAloneShows()} | 7d ${percent(32, 0)}`],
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
      const { status, stdout, stderr } = spawnSync("/bin/sh", ["-c", 'python3 -I "$1" - | {\necho mine; exit 3\n}', "sh", file], { input: input("s1", ms, 21), env: { ...process.env, HOME: home, CLAUDE_CONFIG_DIR: "" }, encoding: "utf8" });
      assert.deepEqual([status, stdout, stderr], [3, "mine\n", ""]);
    }
    assert.deepEqual(fed().rate_limits, limits(21));
    assert.deepEqual([dir, join(dir, "seen"), join(dir, "limits.json"), join(dir, "seen/s1")].map((path) => (statSync(path).mode & 0o777).toString(8)), ["700", "700", "600", "600"]);
  });
});
