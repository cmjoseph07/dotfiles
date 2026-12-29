// The writer's side of the limits feed: what claude-code/statusline.sh of this repo writes of it, and when.
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, utimesSync, writeFileSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import fixture from "./statusline.fixture.js";
import { judge } from "./model.js";

const STATUS_LINE = fileURLToPath(new URL("../../../claude-code/statusline.sh", import.meta.url));
const skip = spawnSync("jq", ["--version"]).status !== 0 && "jq is not installed";

// Claude Code runs it from ~/.claude: a link on the Windows PC, and on the Mac a file of its own, so an edit of one alone
// is caught here.
const RUN = join(homedir(), ".claude/statusline.sh");
test("the status line this machine runs is the repo's", { skip: !existsSync(RUN) && "~/.claude/statusline.sh is not on this machine" }, () => {
  assert.equal(readFileSync(RUN, "utf8"), readFileSync(STATUS_LINE, "utf8"));
});

// The script stamps a write by the real clock, and the judge holds a reading until 8 days past its reset, so the
// limits a session hands over here reset after this run, as a session's do, and not on the fixture's day.
const HOUR = 3600;
const resets = Math.floor(Date.now() / 1000);
const limits = (week) => ({
  five_hour: { ...fixture.rate_limits.five_hour, resets_at: resets + 5 * HOUR },
  seven_day: { ...fixture.rate_limits.seven_day, used_percentage: week, resets_at: resets + 7 * 24 * HOUR },
});
// What a session hands its status line: its id, the time it has spent waiting on the API, and the limits it last got.
const input = (session, apiMs, week) => JSON.stringify({ session_id: session, cost: { total_api_duration_ms: apiMs }, rate_limits: limits(week) });

/** A home of its own for the script, with `run` to hand it an input and `fed` to read the feed back. */
function scratch(body) {
  const home = mkdtempSync(join(tmpdir(), "herdr-usage-"));
  const dir = join(home, ".cache/herdr-usage");
  const run = (text) => spawnSync("bash", [STATUS_LINE], { input: text, env: { ...process.env, HOME: home, HC_TERMINAL_ID: "" } });
  const fed = () => (existsSync(join(dir, "limits.json")) ? JSON.parse(readFileSync(join(dir, "limits.json"), "utf8")) : null);
  try {
    body({ home, dir, run, fed });
  } finally {
    rmSync(home, { recursive: true, force: true });
  }
}

test("a session writes its limits once it has heard from the API since its status line last ran", { skip }, () => {
  scratch(({ run, fed }) => {
    const before = Date.now();
    run(input("s1", 0, 20));
    run(input("s1", 1500, 21));
    assert.deepEqual(fed().rate_limits, limits(21));
    assert.ok(fed().written_at >= before && fed().written_at <= Date.now());
  });
});

// Seen on 2026-12-08: a session idle since the day before redrew its status line and wrote the 82% it last got
// over the 14% of the sessions at work, and the readout took the higher one.
test("an idle session that reruns its status line leaves the feed as another session wrote it", { skip }, () => {
  scratch(({ run, fed }) => {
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
});

// The writer and the judge together, as the readout runs them: the feed read after every run of the script.
test("the readout holds a busy session's 14% through an idle session's redraw of 82%", { skip }, () => {
  scratch(({ dir, run }) => {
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
});

test("a session seen for the first time writes nothing: when it last heard from the API is not known", { skip }, () => {
  scratch(({ run, fed }) => {
    run(input("s1", 409_786, 82));
    assert.equal(fed(), null);
    run(input("s1", 409_786, 82));
    assert.equal(fed(), null);
  });
});

// A time that falls is no answer: the session has the limits of its last one still, however old.
test("a session whose time with the API falls back writes nothing then, and writes at its next answer", { skip }, () => {
  scratch(({ run, fed }) => {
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
});

test("an answer that names no limits is still remembered, so a later rerun with the same time writes nothing", { skip }, () => {
  scratch(({ run, fed }) => {
    run(input("s1", 0, 20));
    run(JSON.stringify({ session_id: "s1", cost: { total_api_duration_ms: 1500 } }));
    run(input("s1", 1500, 82));
    assert.equal(fed(), null);
  });
});

test("an input with no plain session id, or no time with the API, writes nothing and keeps nothing", { skip }, () => {
  scratch(({ home, dir, run, fed }) => {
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
});

test("what is remembered of a session goes 8 days after it was written, and no temp file is left", { skip }, () => {
  scratch(({ dir, run }) => {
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
});
