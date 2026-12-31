import { test } from "node:test";
import assert from "node:assert/strict";
import { limitCells, limitsTooltip, parseLimits } from "./limits.js";

const HOUR = 3600 * 1000, DAY = 24 * HOUR;
const NOW = new Date(2026, 11, 30, 12, 0).getTime();
const WRITTEN = NOW - 5 * 60 * 1000;
const inFive = NOW + 2 * HOUR, inWeek = NOW + 3 * DAY;
const feed = (rate_limits, fields) => JSON.stringify({ rate_limits, written_at: WRITTEN, ...fields });
const both = { five_hour: { used_percentage: 54.6, resets_at: inFive / 1000 }, seven_day: { used_percentage: 32, resets_at: inWeek / 1000 } };

test("parseLimits reads the 5 hour limit and the week's, in that order, each as a whole percent with its reset", () => {
  assert.deepEqual(parseLimits(feed(both), NOW), [
    { key: "five_hour", label: "5h", percent: 55, resetsMs: inFive },
    { key: "seven_day", label: "Week", percent: 32, resetsMs: inWeek },
  ]);
  assert.deepEqual(parseLimits(feed({ seven_day: both.seven_day, five_hour: both.five_hour, seven_day_opus: both.seven_day }), NOW).map((limit) => limit.key), ["five_hour", "seven_day"]);
});

test("parseLimits keeps the limit it can read when the feed does not name the other", () => {
  assert.deepEqual(parseLimits(feed({ seven_day: both.seven_day }), NOW).map((limit) => limit.key), ["seven_day"]);
  assert.deepEqual(parseLimits(feed({ ...both, five_hour: null }), NOW).map((limit) => limit.key), ["seven_day"]);
});

test("parseLimits has no percent for a limit whose reset has passed, and drops it 8 days after", () => {
  const passed = (ago) => parseLimits(feed({ five_hour: { used_percentage: 90, resets_at: (NOW - ago) / 1000 } }, { written_at: NOW - ago - HOUR }), NOW);
  assert.deepEqual(passed(0), [{ key: "five_hour", label: "5h", percent: null, resetsMs: NOW }]);
  assert.deepEqual(passed(8 * DAY).map((limit) => limit.percent), [null]);
  assert.deepEqual(passed(8 * DAY + 1000), []);
});

test("parseLimits takes no limit of another shape, or whose reset lies more than 35 days after its write", () => {
  const one = (limit) => parseLimits(feed({ five_hour: limit }), NOW);
  for (const limit of [7, "55", [], {}, { used_percentage: "55", resets_at: inFive / 1000 }, { used_percentage: -1, resets_at: inFive / 1000 }, { used_percentage: 100.5, resets_at: inFive / 1000 }, { used_percentage: 55 }, { used_percentage: 55, resets_at: 0 }, { used_percentage: 55, resets_at: "soon" }, { used_percentage: 55, resets_at: inFive }, { used_percentage: 55, resets_at: (WRITTEN + 35 * DAY + 1000) / 1000 }]) {
    assert.deepEqual(one(limit), [], JSON.stringify(limit));
  }
  assert.deepEqual(one({ used_percentage: 0, resets_at: (WRITTEN + 35 * DAY) / 1000 }).map((limit) => limit.percent), [0]);
  assert.deepEqual(one({ used_percentage: 100, resets_at: inFive / 1000 }).map((limit) => limit.percent), [100]);
});

test("parseLimits reads nothing of a feed that is missing, malformed, without the time of its write, or written after now", () => {
  for (const text of [null, undefined, "", "{", "null", "42", "[]", '{"rate_limits":7,"written_at":1}', JSON.stringify({ rate_limits: both }), feed(both, { written_at: "now" }), feed(both, { written_at: NOW + 1 })]) {
    assert.deepEqual(parseLimits(text, NOW), [], String(text));
  }
  assert.deepEqual(parseLimits(feed(both), NaN), []);
  assert.equal(parseLimits(feed(both, { written_at: NOW }), NOW).length, 2);
});

test("limitCells gives the 5 hour limit and the week's a cell each, with its percent as text and as the fill of its bar, and - with an empty bar where there is no percent", () => {
  const limits = (five, week) => parseLimits(feed({ five_hour: { used_percentage: five, resets_at: inFive / 1000 }, seven_day: { used_percentage: week, resets_at: inWeek / 1000 } }), NOW);
  const none = (label) => ({ label, text: "-", tone: "dim", fill: 0 });
  assert.deepEqual(limitCells(limits(69, 70)), [{ label: "5h", text: "69%", tone: "ansi2", fill: 69 }, { label: "Week", text: "70%", tone: "working", fill: 70 }]);
  assert.deepEqual(limitCells(limits(89.5, 0)), [{ label: "5h", text: "90%", tone: "blocked", fill: 90 }, { label: "Week", text: "0%", tone: "ansi2", fill: 0 }]);
  assert.deepEqual(limitCells(parseLimits(feed({ seven_day: both.seven_day }), NOW)), [none("5h"), { label: "Week", text: "32%", tone: "ansi2", fill: 32 }]);
  assert.deepEqual(limitCells(parseLimits(feed(both), inFive)), [none("5h"), { label: "Week", text: "32%", tone: "ansi2", fill: 32 }]);
  assert.deepEqual(limitCells([]), [none("5h"), none("Week")]);
});

test("limitCells colors a percent by its band", () => {
  const tones = (...percents) => percents.map((percent) => limitCells(parseLimits(feed({ five_hour: { used_percentage: percent, resets_at: inFive / 1000 } }), NOW))[0].tone);
  assert.deepEqual(tones(0, 69, 70, 89, 90, 100), ["ansi2", "ansi2", "working", "working", "blocked", "blocked"]);
});

test("limitsTooltip names the account, then each limit with its reset as a local weekday and time", () => {
  const resets = { five_hour: new Date(2026, 11, 30, 14, 5).getTime(), seven_day: new Date(2027, 0, 2, 9, 0).getTime() };
  const text = feed({ five_hour: { used_percentage: 55, resets_at: resets.five_hour / 1000 }, seven_day: { used_percentage: 32, resets_at: resets.seven_day / 1000 } });
  assert.equal(limitsTooltip("dana", parseLimits(text, NOW)), "dana\n5h: 55%, resets Wed 14:05\nWeek: 32%, resets Sat 09:00");
  assert.equal(limitsTooltip("dana", parseLimits(text, resets.five_hour)), "dana\n5h: no reading since its reset, Wed 14:05\nWeek: 32%, resets Sat 09:00");
});
