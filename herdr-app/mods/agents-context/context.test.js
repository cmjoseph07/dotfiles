import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, utimesSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import writers from "../usage/writers.fixture.js";
import { accountTone, band, describe, feedPath, limitsPath, parseFeed, parseModel } from "./context.js";

const STARTED = 1_000_000;
const NOW = 2_000_000;
const feed = (fields) => JSON.stringify({ used_percentage: 42, tokens: 84_000, window: 200_000, model: "Fable 5.2", written_at: 1_500_000, ...fields });

test("band names the terminal's green, from 70 the theme's working and from 90 its blocked, the colors and thresholds of the status line", () => {
  assert.equal(band(0), "ansi2");
  assert.equal(band(69), "ansi2");
  assert.equal(band(70), "working");
  assert.equal(band(89), "working");
  assert.equal(band(90), "blocked");
  assert.equal(band(100), "blocked");
});

test("parseFeed reads the percentage, tokens and window of a fresh feed", () => {
  assert.deepEqual(parseFeed(feed(), STARTED, NOW), { percent: 42, tokens: 84_000, window: 200_000 });
});

test("parseFeed rounds the percentage to a whole number, so the band is of what the readout shows", () => {
  assert.equal(parseFeed(feed({ used_percentage: 89.5 }), STARTED, NOW).percent, 90);
  assert.equal(parseFeed(feed({ used_percentage: 69.4 }), STARTED, NOW).percent, 69);
});

// Claude Code 2.1.339 handed its status line these on 2026-12-08, for sessions of Fable 5.2: a
// percentage of 400k tokens beside a window of 1M.
test("parseFeed takes the window the percentage is of when the feed names another", () => {
  const window = (fields) => parseFeed(feed({ window: 1_000_000, ...fields }), STARTED, NOW).window;
  assert.equal(window({ used_percentage: 18, tokens: 71_909 }), 400_000);
  assert.equal(window({ used_percentage: 15, tokens: 59_895 }), 400_000);
  assert.equal(window({ used_percentage: 68, tokens: 271_000 }), 400_000);
  assert.equal(window({ used_percentage: 50, tokens: 100_000, window: 1 }), 200_000);
});

test("parseFeed keeps the feed's window when the tokens are that percentage of it, rounded", () => {
  const window = (fields) => parseFeed(feed({ window: 1_000_000, ...fields }), STARTED, NOW).window;
  assert.equal(window({ used_percentage: 11, tokens: 108_895 }), 1_000_000);
  assert.equal(window({ used_percentage: 18, tokens: 184_378 }), 1_000_000);
  assert.equal(window({ used_percentage: 42.4, tokens: 84_000, window: 200_000 }), 200_000);
  assert.equal(window({ used_percentage: 0, tokens: 0 }), 1_000_000);
  assert.equal(window({ used_percentage: 0, tokens: 4999 }), 1_000_000);
  // A window that is no round number is the feed's to name.
  assert.equal(window({ used_percentage: 50, tokens: 64_000, window: 128_000 }), 128_000);
});

test("parseFeed names no window when the feed's is not the percentage's and two as round would be", () => {
  const window = (fields) => parseFeed(feed({ window: 1_000_000, ...fields }), STARTED, NOW).window;
  // 2% of 400k and of 500k both.
  assert.equal(window({ used_percentage: 2, tokens: 8000 }), null);
  // No percent of a window is 0 with this many tokens in it, short of one too large to tell.
  assert.equal(window({ used_percentage: 0, tokens: 84_000 }), null);
  assert.equal(window({ used_percentage: 5, tokens: 0 }), null);
  // 127k, 128k and 129k, and nothing rounder.
  assert.equal(window({ used_percentage: 50, tokens: 64_000 }), null);
  // The half percent each way is the whole of the slack: 999 tokens are no 0% of 128k, and 187k no 18% of 1M.
  assert.equal(window({ used_percentage: 0, tokens: 999, window: 128_000 }), null);
  assert.equal(window({ used_percentage: 18, tokens: 187_000 }), null);
});

test("parseFeed keeps the feed's window at 100%, where the tokens may be past it", () => {
  const window = (fields) => parseFeed(feed({ used_percentage: 100, ...fields }), STARTED, NOW).window;
  assert.equal(window({ tokens: 210_000, window: 200_000 }), 200_000);
  assert.equal(window({ tokens: 200_000, window: 200_000 }), 200_000);
  // A window the tokens are not yet 99.5% of is still not the percentage's.
  assert.equal(window({ tokens: 400_000, window: 1_000_000 }), 400_000);
  // Under 100% the tokens are inside the window, so one they are past is not it.
  assert.equal(window({ used_percentage: 99, tokens: 210_000, window: 200_000 }), null);
});

test("parseFeed has no window to check without the tokens, and finds one the feed does not name", () => {
  assert.equal(parseFeed(feed({ tokens: null, window: 1_000_000 }), STARTED, NOW).window, 1_000_000);
  assert.equal(parseFeed(feed({ used_percentage: 18, tokens: 71_909, window: null }), STARTED, NOW).window, 400_000);
});

test("parseFeed accepts the edges of the range", () => {
  assert.equal(parseFeed(feed({ used_percentage: 0 }), STARTED, NOW).percent, 0);
  assert.equal(parseFeed(feed({ used_percentage: 100 }), STARTED, NOW).percent, 100);
});

test("parseFeed shows nothing for a missing feed", () => {
  assert.equal(parseFeed(null, STARTED, NOW), null);
  assert.equal(parseFeed(undefined, STARTED, NOW), null);
  assert.equal(parseFeed("", STARTED, NOW), null);
});

test("parseFeed shows nothing for a malformed feed", () => {
  assert.equal(parseFeed("{", STARTED, NOW), null);
  assert.equal(parseFeed("not json", STARTED, NOW), null);
  assert.equal(parseFeed("null", STARTED, NOW), null);
  assert.equal(parseFeed("42", STARTED, NOW), null);
  assert.equal(parseFeed('"42"', STARTED, NOW), null);
  assert.equal(parseFeed("[42]", STARTED, NOW), null);
});

test("parseFeed shows nothing for a percentage that is not a number from 0 to 100", () => {
  assert.equal(parseFeed(feed({ used_percentage: null }), STARTED, NOW), null);
  assert.equal(parseFeed(feed({ used_percentage: "42" }), STARTED, NOW), null);
  assert.equal(parseFeed(feed({ used_percentage: true }), STARTED, NOW), null);
  assert.equal(parseFeed(feed({ used_percentage: -1 }), STARTED, NOW), null);
  assert.equal(parseFeed(feed({ used_percentage: 100.1 }), STARTED, NOW), null);
  assert.equal(parseFeed('{"used_percentage":1e400,"written_at":1500000}', STARTED, NOW), null);
});

test("parseFeed shows nothing for a feed written before its terminal started", () => {
  assert.equal(parseFeed(feed({ written_at: STARTED - 1 }), STARTED, NOW), null);
  assert.equal(parseFeed(feed({ written_at: STARTED }), STARTED, NOW).percent, 42);
});

test("parseFeed shows nothing for a feed dated in the future", () => {
  assert.equal(parseFeed(feed({ written_at: NOW + 1 }), STARTED, NOW), null);
  assert.equal(parseFeed(feed({ written_at: NOW }), STARTED, NOW).percent, 42);
});

test("parseFeed shows nothing when the write time or the terminal's start is unknown", () => {
  assert.equal(parseFeed(feed({ written_at: undefined }), STARTED, NOW), null);
  assert.equal(parseFeed(feed({ written_at: "1500000" }), STARTED, NOW), null);
  assert.equal(parseFeed(feed(), undefined, NOW), null);
  assert.equal(parseFeed(feed(), null, NOW), null);
  assert.equal(parseFeed(feed(), "1000000", NOW), null);
  assert.equal(parseFeed(feed(), NaN, NOW), null);
});

test("parseFeed shows nothing when the current time is unknown", () => {
  assert.equal(parseFeed(feed(), STARTED, undefined), null);
  assert.equal(parseFeed(feed(), STARTED, NaN), null);
  assert.equal(parseFeed(feed(), STARTED, "2000000"), null);
});

test("parseFeed keeps the percentage when tokens or window are unusable", () => {
  assert.deepEqual(parseFeed(feed({ tokens: null, window: null }), STARTED, NOW), { percent: 42, tokens: null, window: null });
  assert.deepEqual(parseFeed(feed({ tokens: -5, window: 0 }), STARTED, NOW), { percent: 42, tokens: null, window: null });
  assert.deepEqual(parseFeed(feed({ tokens: "84000", window: {} }), STARTED, NOW), { percent: 42, tokens: null, window: null });
});

test("parseFeed keeps the smallest usable tokens and window", () => {
  assert.deepEqual(parseFeed(feed({ used_percentage: 0, tokens: 0, window: 1 }), STARTED, NOW), { percent: 0, tokens: 0, window: 1 });
});

test("parseModel reads the model and the effort of a fresh feed", () => {
  assert.deepEqual(parseModel(feed({ effort: "max" }), STARTED, NOW), { model: "Fable 5.2", effort: "max", account: null });
});

test("parseModel keeps the one it can read when the other is missing or no text", () => {
  assert.deepEqual(parseModel(feed(), STARTED, NOW), { model: "Fable 5.2", effort: null, account: null });
  assert.deepEqual(parseModel(feed({ model: null, effort: "high" }), STARTED, NOW), { model: null, effort: "high", account: null });
  assert.deepEqual(parseModel(feed({ model: 5, effort: "high" }), STARTED, NOW), { model: null, effort: "high", account: null });
  assert.deepEqual(parseModel(feed({ effort: { level: "high" } }), STARTED, NOW), { model: "Fable 5.2", effort: null, account: null });
  assert.deepEqual(parseModel(feed({ effort: "" }), STARTED, NOW), { model: "Fable 5.2", effort: null, account: null });
});

test("parseModel reads a feed whose percentage is not known yet, as a session's first is", () => {
  assert.deepEqual(parseModel(feed({ used_percentage: null, effort: "max" }), STARTED, NOW), { model: "Fable 5.2", effort: "max", account: null });
});

test("parseModel takes the control characters out, so no name draws as one", () => {
  assert.deepEqual(parseModel(feed({ model: "Fable\u001b[31m 5.2\n", effort: "\u0007\u009b" }), STARTED, NOW), { model: "Fable[31m 5.2", effort: null, account: null });
});

test("parseModel reads the account the session is signed in to, by the name before the @", () => {
  assert.deepEqual(parseModel(feed({ effort: "max", account: "dana.w+ranch" }), STARTED, NOW), { model: "Fable 5.2", effort: "max", account: "dana.w+ranch" });
  assert.deepEqual(parseModel(feed({ model: null, account: "dana" }), STARTED, NOW), { model: null, effort: null, account: "dana" });
});

test("parseModel takes no account that is not a plain name, as it becomes part of a path", () => {
  for (const account of ["", "../escaped", "a/b", ".hidden", "dana@example.com", "da na", "da\nna", "x".repeat(65), 7, null, { name: "dana" }]) {
    assert.deepEqual(parseModel(feed({ account }), STARTED, NOW), { model: "Fable 5.2", effort: null, account: null }, String(account));
  }
});

test("parseModel shows nothing when the feed names neither", () => {
  assert.equal(parseModel(feed({ model: null }), STARTED, NOW), null);
  assert.equal(parseModel(feed({ model: "", effort: 3 }), STARTED, NOW), null);
});

test("parseModel shows nothing for a missing or malformed feed", () => {
  for (const text of [null, undefined, "", "{", "null", "42", '"Fable 5.2"']) assert.equal(parseModel(text, STARTED, NOW), null);
});

test("parseModel shows nothing for a feed not written between its terminal's start and now", () => {
  assert.equal(parseModel(feed({ written_at: STARTED - 1 }), STARTED, NOW), null);
  assert.equal(parseModel(feed({ written_at: NOW + 1 }), STARTED, NOW), null);
  assert.equal(parseModel(feed({ written_at: undefined }), STARTED, NOW), null);
  assert.equal(parseModel(feed(), undefined, NOW), null);
  assert.equal(parseModel(feed(), STARTED, NaN), null);
  assert.deepEqual(parseModel(feed({ written_at: STARTED }), STARTED, NOW), { model: "Fable 5.2", effort: null, account: null });
  assert.deepEqual(parseModel(feed({ written_at: NOW }), STARTED, NOW), { model: "Fable 5.2", effort: null, account: null });
});

test("feedPath names the feed file of a local terminal", () => {
  assert.equal(feedPath("/Users/me", "t4"), "/Users/me/.cache/herdr-context/t4.json");
  assert.equal(feedPath("/Users/me", "t1b"), "/Users/me/.cache/herdr-context/t1b.json");
  assert.equal(feedPath("/Users/me", "A_b-9"), "/Users/me/.cache/herdr-context/A_b-9.json");
  assert.equal(feedPath("/Users/me", "x".repeat(64)), `/Users/me/.cache/herdr-context/${"x".repeat(64)}.json`);
});

test("feedPath refuses an address that is not a plain id", () => {
  assert.equal(feedPath("/Users/me", "vps/t7"), null);
  assert.equal(feedPath("/Users/me", "../t4"), null);
  assert.equal(feedPath("/Users/me", ".."), null);
  assert.equal(feedPath("/Users/me", "t4.json"), null);
  assert.equal(feedPath("/Users/me", "t4\n"), null);
  assert.equal(feedPath("/Users/me", ""), null);
  assert.equal(feedPath("/Users/me", undefined), null);
  assert.equal(feedPath("/Users/me", 4), null);
  assert.equal(feedPath("/Users/me", "x".repeat(65)), null);
});

test("accountTone gives an account one color of the theme, the same each time, and never one of a warning", () => {
  const names = ["dana", "lee", "sam", "dana.w+ranch", "a", "x".repeat(64)];
  for (const name of names) {
    assert.equal(accountTone(name), accountTone(name), name);
    assert.ok(["ansi2", "ansi4", "ansi6", "ansi5", "foreground"].includes(accountTone(name)), name);
  }
  assert.ok(new Set(names.map(accountTone)).size > 1, "every account has the one color");
});

test("limitsPath names the limits feed of an account", () => {
  assert.equal(limitsPath("/Users/me", "dana"), "/Users/me/.cache/herdr-usage/limits-dana.json");
  assert.equal(limitsPath("/Users/me", "dana.w+ranch"), "/Users/me/.cache/herdr-usage/limits-dana.w+ranch.json");
});

test("limitsPath refuses an account that is not a plain name", () => {
  for (const account of ["", "../escaped", "a/b", ".hidden", "..", "dana@example.com", "x".repeat(65), 7, null, undefined]) assert.equal(limitsPath("/Users/me", account), null, String(account));
});

test("describe spells out the tokens and window when both are known", () => {
  assert.equal(describe({ percent: 15, tokens: 154_376, window: 1_000_000 }), "Context 15% - 154k of 1M tokens");
  assert.equal(describe({ percent: 42, tokens: 84_000, window: 200_000 }), "Context 42% - 84k of 200k tokens");
  assert.equal(describe({ percent: 1, tokens: 950, window: 1_500_000 }), "Context 1% - 950 of 1.5M tokens");
});

test("describe changes unit where the rounded number would", () => {
  assert.equal(describe({ percent: 1, tokens: 999, window: 1000 }), "Context 1% - 999 of 1k tokens");
  assert.equal(describe({ percent: 1, tokens: 1600, window: 999_499 }), "Context 1% - 2k of 999k tokens");
  assert.equal(describe({ percent: 1, tokens: 0, window: 999_500 }), "Context 1% - 0 of 1M tokens");
});

test("describe falls back to the percentage alone", () => {
  assert.equal(describe({ percent: 42, tokens: null, window: 200_000 }), "Context 42%");
  assert.equal(describe({ percent: 42, tokens: 84_000, window: null }), "Context 42%");
});

// The other side of the feed: what a status line writes must be what parseFeed reads, by each of the two that do.
for (const { name, skip, run: write } of writers) {
  test(`${name} writes a feed parseFeed reads, and removes it when it cannot`, { skip }, () => {
    const home = mkdtempSync(join(tmpdir(), "herdr-context-"));
    const run = (input) => write(input, { HOME: home, HC_TERMINAL_ID: "t9" });
    const path = feedPath(home, "t9");
    try {
      const started = Date.now();
      const read = (parse) => parse(readFileSync(path, "utf8"), started, Date.now());
      const full = JSON.stringify({
        model: { display_name: "Fable 5.2" },
        effort: { level: "max" },
        context_window: {
          used_percentage: 42.4,
          context_window_size: 200_000,
          current_usage: { input_tokens: 1000, cache_creation_input_tokens: 2000, cache_read_input_tokens: 81_000, output_tokens: 500 },
        },
      });
      run(full);
      assert.deepEqual(read(parseFeed), { percent: 42, tokens: 84_000, window: 200_000 });
      assert.deepEqual(read(parseModel), { model: "Fable 5.2", effort: "max", account: null });
      const signedIn = (folder, emailAddress) => { mkdirSync(folder, { recursive: true }); writeFileSync(join(folder, ".claude.json"), JSON.stringify({ oauthAccount: { emailAddress } })); };
      signedIn(home, "dana.w+ranch@example.com");
      run(full);
      assert.equal(read(parseModel).account, "dana.w+ranch");
      signedIn(join(home, "second"), "lee@example.com");
      write(full, { HOME: home, HC_TERMINAL_ID: "t9", CLAUDE_CONFIG_DIR: join(home, "second") });
      assert.equal(read(parseModel).account, "lee");
      for (const email of ["../../escaped@example.com", "@example.com", "a/b@example.com", `${"x".repeat(65)}@example.com`, 7, null]) {
        signedIn(home, email);
        run(full);
        assert.equal(read(parseModel).account, null, String(email));
      }
      for (const text of ["not json", "[]", '{"oauthAccount":7}']) {
        writeFileSync(join(home, ".claude.json"), text);
        run(full);
        assert.deepEqual(read(parseModel), { model: "Fable 5.2", effort: "max", account: null }, text);
      }
      rmSync(join(home, ".claude.json"));
      rmSync(join(home, "second"), { recursive: true });
      // A session that names no effort still writes its model, and one before its first answer has no tokens.
      run(JSON.stringify({ model: { id: "claude-fable-5-2" }, context_window: { used_percentage: 1, context_window_size: 200_000, current_usage: null } }));
      assert.deepEqual([read(parseFeed), read(parseModel)], [{ percent: 1, tokens: null, window: 200_000 }, { model: "claude-fable-5-2", effort: null, account: null }]);
      for (const input of ['{"context_window":"not an object"}', "not json", `${full} ${full}`, ""]) {
        run(full);
        assert.equal(existsSync(path), true);
        run(input);
        assert.equal(existsSync(path), false, input);
      }
    } finally {
      rmSync(home, { recursive: true, force: true });
    }
  });
}

for (const { name, skip, run: write } of writers) {
  const session = JSON.stringify({ model: { id: "claude-fable-5-2" }, context_window: { used_percentage: 1 } });

  test(`${name} writes no context for a terminal without a plain id`, { skip }, () => {
    const home = mkdtempSync(join(tmpdir(), "herdr-context-"));
    try {
      for (const id of ["", "../t9", "a/b", ".t9", "t9\n", "x".repeat(65)]) write(session, { HOME: home, HC_TERMINAL_ID: id });
      assert.deepEqual(readdirSync(home), []);
    } finally {
      rmSync(home, { recursive: true, force: true });
    }
  });

  test(`${name} drops the contexts written more than 8 days ago, whose terminals are gone`, { skip }, () => {
    const home = mkdtempSync(join(tmpdir(), "herdr-context-")), folder = join(home, ".cache/herdr-context");
    try {
      mkdirSync(folder, { recursive: true });
      for (const [file, days] of [["gone.json", 8.01], ["kept.json", 7.9]]) {
        writeFileSync(join(folder, file), "{}");
        utimesSync(join(folder, file), Date.now() / 1000 - days * 86400, Date.now() / 1000 - days * 86400);
      }
      write(session, { HOME: home, HC_TERMINAL_ID: "t9" });
      assert.deepEqual(readdirSync(folder).sort(), ["kept.json", "t9.json"]);
    } finally {
      rmSync(home, { recursive: true, force: true });
    }
  });
}
