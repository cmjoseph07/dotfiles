import { test } from "node:test";
import assert from "node:assert/strict";
import input from "./statusline.fixture.js";
import { band as contextBand } from "../agents-context/context.js";
import { FOOT, HEADER, ROW, band, blockHeight, feedPath, heldKey, isRail, judge, label, labelWidth, limitRows, moves, ownBlock, parseHeld, railCell, resetText, resizeTo, timeLeft, tooltip } from "./model.js";

const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

// Tuesday 1 December 2026, 09:00 local time, whatever zone the tests run in.
const TUESDAY = new Date(2026, 11, 1, 9, 0, 0).getTime();
const NOW = TUESDAY - 3 * DAY;

const seconds = (ms) => Math.floor(ms / 1000);
const limit = (percent, resetsMs) => ({ used_percentage: percent, resets_at: seconds(resetsMs) });
const feed = (limits, writtenAt = NOW - MINUTE) => JSON.stringify({ rate_limits: limits, written_at: writtenAt });
const reading = (percent, resetsMs, writtenAt = NOW - MINUTE) => ({ percent, resets_at: seconds(resetsMs), written_at: writtenAt });

// --- the judge of readings ---

test("judge takes a first reading of each limit the feed names", () => {
  const held = judge({}, feed({ five_hour: limit(41.5, NOW + HOUR), seven_day: limit(63, TUESDAY) }), NOW);
  assert.deepEqual(held, { five_hour: reading(41.5, NOW + HOUR), seven_day: reading(63, TUESDAY) });
});

test("judge takes a limit it has no name for, as the feed names it", () => {
  const held = judge({}, feed({ seven_day_opus: limit(12, TUESDAY), five_hour: limit(41.5, NOW + HOUR) }), NOW);
  assert.deepEqual(held, { seven_day_opus: reading(12, TUESDAY), five_hour: reading(41.5, NOW + HOUR) });
});

// The status line writes only what a session has just heard from the API (statusline.test.js), so of two
// readings the one written later is the truer, whatever each says.
for (const [name, fed, resets] of [
  ["a higher percent", 89, TUESDAY],
  ["a lower percent: the limit was reset or raised inside its window", 11, TUESDAY],
  ["the same percent, which is then read that much later", 88, TUESDAY],
  ["a later reset", 3, TUESDAY + 7 * DAY],
  ["an earlier reset", 3, TUESDAY - DAY],
]) {
  test(`judge takes the reading written later, with ${name}`, () => {
    const held = { seven_day: reading(88, TUESDAY, NOW - HOUR) };
    const next = judge(held, feed({ seven_day: limit(fed, resets) }, NOW - MINUTE), NOW);
    assert.deepEqual(next, { seven_day: reading(fed, resets, NOW - MINUTE) });
  });
}

test("judge keeps the held reading over one written before it, whatever its percent and reset", () => {
  const held = { seven_day: reading(14, TUESDAY, NOW - MINUTE) };
  for (const [fed, resets] of [[82, TUESDAY], [3, TUESDAY], [14, TUESDAY], [82, TUESDAY + 7 * DAY]]) {
    assert.deepEqual(judge(held, feed({ seven_day: limit(fed, resets) }, NOW - HOUR), NOW), held);
  }
});

test("judge keeps the held reading over another with the same write time: only a later write is newer", () => {
  const held = { seven_day: reading(14, TUESDAY, NOW - MINUTE) };
  assert.deepEqual(judge(held, feed({ seven_day: limit(82, TUESDAY) }, NOW - MINUTE), NOW), held);
});

test("judge keeps the held reading when the feed is read again: the write it came from is no later one", () => {
  const first = judge({}, feed({ five_hour: limit(41.5, NOW + HOUR) }, NOW - HOUR), NOW - HOUR);
  const again = judge(first, feed({ five_hour: limit(41.5, NOW + HOUR) }, NOW - HOUR), NOW);
  assert.equal(JSON.stringify(again), JSON.stringify(first));
});

test("judge settles each limit by itself", () => {
  const held = { five_hour: reading(40, NOW + HOUR, NOW - SECOND), seven_day: reading(88, TUESDAY, NOW - HOUR) };
  const next = judge(held, feed({ five_hour: limit(39, NOW + HOUR), seven_day: limit(11, TUESDAY) }, NOW - MINUTE), NOW);
  assert.deepEqual(next, { five_hour: reading(40, NOW + HOUR, NOW - SECOND), seven_day: reading(11, TUESDAY, NOW - MINUTE) });
});

test("judge keeps a held limit the feed does not name, up to 8 days past its reset", () => {
  const held = { seven_day: reading(63, TUESDAY) };
  const next = judge(held, feed({ five_hour: limit(10, NOW + HOUR) }), NOW);
  assert.deepEqual(next, { seven_day: reading(63, TUESDAY), five_hour: reading(10, NOW + HOUR) });
});

test("judge drops a held reading once its reset passed more than 8 days ago, with a feed or with none", () => {
  const held = { five_hour: reading(10, NOW + HOUR), seven_day_opus: reading(63, NOW - 8 * DAY - SECOND, NOW - 20 * DAY) };
  assert.deepEqual(judge(held, feed({ five_hour: limit(10, NOW + HOUR) }), NOW), { five_hour: reading(10, NOW + HOUR) });
  assert.deepEqual(judge(held, null, NOW), { five_hour: reading(10, NOW + HOUR) });
});

test("judge holds a reading for the whole of the 8 days past its reset", () => {
  const held = { seven_day_opus: reading(63, NOW - 8 * DAY, NOW - 20 * DAY) };
  assert.deepEqual(judge(held, null, NOW), held);
});

test("judge takes no reading whose reset passed more than 8 days ago", () => {
  assert.deepEqual(judge({}, feed({ five_hour: limit(10, NOW - 8 * DAY - SECOND) }), NOW), {});
});

test("judge holds no more than the six limits that have a row, whatever the feed names", () => {
  const names = ["zeta", "five_hour", "beta", "alpha", "seven_day", "gamma", "delta", "eta"];
  const next = judge({ theta: reading(10, NOW + HOUR) }, feed(Object.fromEntries(names.map((key) => [key, limit(10, NOW + HOUR)]))), NOW);
  assert.deepEqual(Object.keys(next), ["five_hour", "seven_day", "alpha", "beta", "delta", "eta"]);
});

test("judge counts the six after a stale reading is dropped, so the limit behind it has its row", () => {
  const held = Object.fromEntries(["five_hour", "seven_day", "a", "b", "c", "d", "e"].map((key) => [key, reading(10, NOW + HOUR)]));
  held.a = reading(10, NOW - 9 * DAY, NOW - 20 * DAY);
  assert.deepEqual(Object.keys(judge(held, null, NOW)), ["five_hour", "seven_day", "b", "c", "d", "e"]);
});

test("judge leaves the readings it was handed as they were: the view tells a change by comparing the two", () => {
  const held = Object.freeze({ five_hour: Object.freeze(reading(10, NOW + HOUR, NOW - HOUR)) });
  const next = judge(held, feed({ five_hour: limit(20, NOW + 5 * HOUR), seven_day: limit(63, TUESDAY) }), NOW);
  assert.deepEqual(held, { five_hour: reading(10, NOW + HOUR, NOW - HOUR) });
  assert.deepEqual(next, { five_hour: reading(20, NOW + 5 * HOUR), seven_day: reading(63, TUESDAY) });
});

test("judge gives back the same text for a feed that changes nothing, in whatever order it names the limits", () => {
  const held = parseHeld(JSON.stringify({ seven_day_opus: reading(5, TUESDAY), seven_day: reading(63, TUESDAY), five_hour: reading(41.5, NOW + HOUR) }), NOW);
  const same = feed({ seven_day: limit(63, TUESDAY), seven_day_opus: limit(5, TUESDAY), five_hour: limit(41.5, NOW + HOUR) });
  assert.equal(JSON.stringify(judge(held, same, NOW)), JSON.stringify(held));
});

for (const [name, wrong] of [
  ["a percent that is no number", { used_percentage: "41", resets_at: seconds(NOW + HOUR) }],
  ["a percent under 0", limit(-1, NOW + HOUR)],
  ["a percent over 100", limit(100.5, NOW + HOUR)],
  ["a percent that is null", { used_percentage: null, resets_at: seconds(NOW + HOUR) }],
  ["a reset that is no number", { used_percentage: 41, resets_at: "soon" }],
  ["a reset that is a number in a string", { used_percentage: 41, resets_at: String(seconds(NOW + HOUR)) }],
  ["a reset in milliseconds, further off than any window", { used_percentage: 41, resets_at: NOW + HOUR }],
  ["a reset of 0", { used_percentage: 41, resets_at: 0 }],
  ["no reset", { used_percentage: 41 }],
  ["a limit that is no object", 41],
  ["a limit that is null", null],
]) {
  test(`judge takes no reading from ${name}`, () => {
    assert.deepEqual(judge({}, feed({ five_hour: wrong }), NOW), {});
  });
}

// JSON has no number that is not finite, but one too large to hold is read as one.
for (const [name, fields] of [
  ["a percent that is not finite", `"used_percentage":1e999,"resets_at":${seconds(NOW + HOUR)}`],
  ["a reset that is not finite", '"used_percentage":41,"resets_at":1e999'],
]) {
  test(`judge takes no reading from ${name}`, () => {
    assert.deepEqual(judge({}, `{"rate_limits":{"five_hour":{${fields}}},"written_at":${NOW - MINUTE}}`, NOW), {});
  });
}

test("judge takes a reset up to five weeks after the write, and none beyond: a far one would be held long after its limit was last named", () => {
  const written = NOW - MINUTE;
  assert.deepEqual(Object.keys(judge({}, feed({ monthly: limit(41, written + 35 * DAY) }, written), NOW)), ["monthly"]);
  assert.deepEqual(judge({}, feed({ monthly: limit(41, written + 35 * DAY + SECOND) }, written), NOW), {});
});

for (const key of ["Seven_Day", "seven day", "seven-day", "", "a".repeat(33), "week\nend", "opus!", "_", "_opus", "__proto__"]) {
  test(`judge takes no reading under a key that is no plain name: ${JSON.stringify(key)}`, () => {
    assert.deepEqual(judge({}, feed({ [key]: limit(41, NOW + HOUR) }), NOW), {});
  });
}

test("judge takes a key of 32 plain characters", () => {
  const key = `seven_day_${"x".repeat(22)}`;
  assert.deepEqual(Object.keys(judge({}, feed({ [key]: limit(41, NOW + HOUR) }), NOW)), [key]);
});

test("judge takes a key that starts with a digit", () => {
  assert.deepEqual(Object.keys(judge({}, feed({ "7d": limit(41, NOW + HOUR) }), NOW)), ["7d"]);
});

test("judge takes a limit under a name every object has", () => {
  const next = judge({}, feed({ constructor: limit(41, NOW + HOUR) }), NOW);
  assert.deepEqual(Object.entries(next), [["constructor", reading(41, NOW + HOUR)]]);
  assert.deepEqual(Object.keys(judge(next, feed({ constructor: limit(42, NOW + HOUR) }), NOW)), ["constructor"]);
});

test("judge takes the edges of the shape: 0 and 100 percent, written now", () => {
  const next = judge({}, feed({ five_hour: limit(0, NOW + HOUR), seven_day: limit(100, TUESDAY) }, NOW), NOW);
  assert.deepEqual(next, { five_hour: reading(0, NOW + HOUR, NOW), seven_day: reading(100, TUESDAY, NOW) });
});

test("judge takes the good limit beside a bad one", () => {
  const next = judge({}, feed({ five_hour: limit(140, NOW + HOUR), seven_day: limit(63, TUESDAY) }), NOW);
  assert.deepEqual(next, { seven_day: reading(63, TUESDAY) });
});

test("judge takes nothing from a feed written after now", () => {
  const held = { five_hour: reading(10, NOW + HOUR) };
  assert.deepEqual(judge(held, feed({ five_hour: limit(50, NOW + 5 * HOUR) }, NOW + 1), NOW), held);
});

for (const [name, text] of [
  ["no feed", null],
  ["a feed that is not JSON", "{\"rate_limits\":"],
  ["an empty feed", ""],
  ["a feed that is no object", "[1]"],
  ["a feed with no write time", JSON.stringify({ rate_limits: { five_hour: limit(50, NOW + HOUR) } })],
  ["a feed with no limits", JSON.stringify({ written_at: NOW - MINUTE })],
  ["a feed whose limits are no object", JSON.stringify({ rate_limits: "none", written_at: NOW - MINUTE })],
  ["a feed whose limits are a list", JSON.stringify({ rate_limits: [limit(50, NOW + HOUR)], written_at: NOW - MINUTE })],
]) {
  test(`judge keeps what it holds over ${name}`, () => {
    const held = { five_hour: reading(10, NOW + HOUR) };
    assert.deepEqual(judge(held, text, NOW), held);
  });
}

test("judge reads the kept status line input as the feed holds it", () => {
  const written = input.rate_limits.five_hour.resets_at * 1000 - HOUR;
  const next = judge({}, JSON.stringify({ rate_limits: input.rate_limits, written_at: written }), written + SECOND);
  assert.deepEqual(next, {
    five_hour: { percent: 20, resets_at: 1795981800, written_at: written },
    seven_day: { percent: 27, resets_at: 1796205600, written_at: written },
  });
});

// --- the held readings ---

test("parseHeld reads back what was held, a limit with no name of its own among them", () => {
  const held = { five_hour: reading(41.5, NOW + HOUR), seven_day: reading(63, TUESDAY), seven_day_opus: reading(5, TUESDAY) };
  assert.deepEqual(parseHeld(JSON.stringify(held), NOW), held);
});

test("parseHeld drops a reading of the wrong shape or under a key that is no plain name, and keeps the other", () => {
  const text = JSON.stringify({ five_hour: { percent: 300, resets_at: 5, written_at: 1 }, seven_day: reading(63, TUESDAY), "Not Plain": reading(1, TUESDAY), none: null });
  assert.deepEqual(parseHeld(text, NOW), { seven_day: reading(63, TUESDAY) });
});

test("parseHeld drops what the judge would not take today: a reset beyond any window of its write, and a write time that is no number", () => {
  const text = JSON.stringify({
    five_hour: { percent: 99, resets_at: NOW + HOUR, written_at: NOW },
    seven_day: { percent: 63, resets_at: seconds(TUESDAY) },
    seven_day_opus: { percent: 63, resets_at: seconds(TUESDAY), written_at: String(NOW) },
    monthly: { percent: 2, resets_at: seconds(TUESDAY), written_at: 0 },
    weekly: { percent: 2, resets_at: seconds(TUESDAY), written_at: -1e308 },
  });
  assert.deepEqual(parseHeld(text, NOW), {});
});

test("parseHeld drops what the judge would hold no longer: a reset more than 8 days back, and a limit past the six", () => {
  const stale = { five_hour: reading(10, NOW + HOUR), seven_day: reading(63, NOW - 8 * DAY - SECOND, NOW - 20 * DAY) };
  assert.deepEqual(parseHeld(JSON.stringify(stale), NOW), { five_hour: reading(10, NOW + HOUR) });
  const many = Object.fromEntries(["g", "f", "e", "d", "c", "b", "a"].map((key) => [key, reading(10, NOW + HOUR)]));
  assert.deepEqual(Object.keys(parseHeld(JSON.stringify(many), NOW)), ["a", "b", "c", "d", "e", "f"]);
});

test("parseHeld drops a stored reading written after now, as the judge takes no feed written then", () => {
  const text = JSON.stringify({ five_hour: reading(10, NOW + HOUR, NOW + 1), seven_day: reading(63, TUESDAY, NOW) });
  assert.deepEqual(parseHeld(text, NOW), { seven_day: reading(63, TUESDAY, NOW) });
});

test("parseHeld counts the six after a reading written after now is dropped, so the limit behind it has its row", () => {
  const many = Object.fromEntries(["a", "b", "c", "d", "e", "f", "g"].map((key) => [key, reading(10, NOW + HOUR)]));
  many.a = reading(10, NOW + HOUR, NOW + 1);
  assert.deepEqual(Object.keys(parseHeld(JSON.stringify(many), NOW)), ["b", "c", "d", "e", "f", "g"]);
});

test("parseHeld holds the three numbers of a stored reading and nothing else stored beside them", () => {
  const text = JSON.stringify({ five_hour: { ...reading(10, NOW + HOUR), label: "Mine", junk: [1] } });
  assert.deepEqual(parseHeld(text, NOW), { five_hour: reading(10, NOW + HOUR) });
});

test("parseHeld gives nothing for nothing held, or for what is no JSON object", () => {
  for (const text of [null, "", "nope", "[]", "7", "null"]) assert.deepEqual(parseHeld(text, NOW), {});
});

test("heldKey is by the feed's path, so a made-up feed never shares readings with the real one", () => {
  assert.equal(heldKey("/Users/me/.cache/herdr-usage/limits.json"), "readings:/Users/me/.cache/herdr-usage/limits.json");
  assert.notEqual(heldKey("/tmp/a/limits.json"), heldKey("/tmp/b/limits.json"));
});

test("feedPath is the block's feed prop, and the real feed without one", () => {
  assert.equal(feedPath("/Users/me", "/tmp/capture/limits.json"), "/tmp/capture/limits.json");
  for (const prop of [undefined, null, "", 7]) assert.equal(feedPath("/Users/me", prop), "/Users/me/.cache/herdr-usage/limits.json");
});

// --- labels ---

test("label names the two limits the source names today", () => {
  assert.equal(label("five_hour"), "5h");
  assert.equal(label("seven_day"), "Week");
});

test("label reads a further weekly limit as what it is of", () => {
  assert.equal(label("seven_day_opus"), "Opus");
  assert.equal(label("seven_day_sonnet"), "Sonnet");
  assert.equal(label("seven_day_oauth_apps"), "Oauth apps");
});

test("label reads any other key as itself, with a capital and its underscores as spaces", () => {
  assert.equal(label("monthly"), "Monthly");
  assert.equal(label("one_hour"), "One hour");
  assert.equal(label("one__hour"), "One hour");
  assert.equal(label("seven_day_"), "Seven day");
  assert.equal(label("7d"), "7d");
});

const labelled = (...labels) => labels.map((text) => ({ label: text }));

test("labelWidth is one width for every row: that of the longest label shown, and no less than Week needs", () => {
  assert.equal(labelWidth(labelled("5h", "Week")), 30);
  assert.equal(labelWidth(labelled("5h")), 30);
  assert.equal(labelWidth(labelled("5h", "Week", "Sonnet")), 41);
  assert.equal(labelWidth([]), 30);
});

test("labelWidth stops growing at 12 characters, where a label ends in an ellipsis", () => {
  assert.equal(labelWidth(labelled("x".repeat(12))), 80);
  assert.equal(labelWidth(labelled("x".repeat(13))), 80);
  assert.equal(labelWidth(labelled("5h", "x".repeat(32))), 80);
});

// --- reset texts ---

test("timeLeft under a minute reads <1m", () => {
  assert.equal(timeLeft(1), "<1m");
  assert.equal(timeLeft(59 * SECOND), "<1m");
});

test("timeLeft under an hour reads minutes", () => {
  assert.equal(timeLeft(60 * SECOND), "1m");
  assert.equal(timeLeft(14 * MINUTE + 59 * SECOND), "14m");
  assert.equal(timeLeft(59 * MINUTE + 59 * SECOND), "59m");
});

test("timeLeft from an hour reads hours and minutes", () => {
  assert.equal(timeLeft(60 * MINUTE), "1h 0m");
  assert.equal(timeLeft(2 * HOUR + 14 * MINUTE + 30 * SECOND), "2h 14m");
  assert.equal(timeLeft(DAY - 1), "23h 59m");
});

test("resetText under 24 hours is the time left, as the 5 hour limit always reads", () => {
  assert.equal(resetText(NOW + 2 * HOUR + 14 * MINUTE, NOW), "2h 14m");
});

test("resetText from 24 hours is the weekday and 24 hour local time, as the week reads", () => {
  assert.equal(resetText(TUESDAY, NOW), "Tue 09:00");
  assert.equal(resetText(new Date(2026, 11, 6, 18, 5).getTime(), new Date(2026, 11, 1, 9, 0).getTime()), "Sun 18:05");
});

test("resetText turns to the time left inside the last 24 hours", () => {
  assert.equal(resetText(TUESDAY, TUESDAY - DAY), "Tue 09:00");
  assert.equal(resetText(TUESDAY, TUESDAY - DAY + 1), "23h 59m");
  assert.equal(resetText(TUESDAY, TUESDAY - 30 * SECOND), "<1m");
});

test("resetText beyond 7 days is the day and month: a weekday alone would name the wrong week", () => {
  assert.equal(resetText(TUESDAY, TUESDAY - 7 * DAY), "Tue 09:00");
  assert.equal(resetText(TUESDAY, TUESDAY - 7 * DAY - 1), "1 Dec");
  assert.equal(resetText(new Date(2027, 0, 12, 9, 0).getTime(), NOW), "12 Jan");
});

test("resetText names each of the seven weekdays and each of the twelve months", () => {
  // Sunday 29 November 2026 and the six days after it, then the 15th of each month of 2027.
  ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].forEach((name, day) => {
    const at = new Date(2026, 10, 29 + day, 9, 0).getTime();
    assert.equal(resetText(at, at - 2 * DAY), `${name} 09:00`);
  });
  ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].forEach((name, month) => {
    const at = new Date(2027, month, 15, 9, 0).getTime();
    assert.equal(resetText(at, at - 8 * DAY), `15 ${name}`);
  });
});

// The last half hour of 2026 and the first of 2027, local time: read as UTC, one of the two is on
// another day, in another month, in any zone more than half an hour from UTC.
const LATE = new Date(2026, 11, 31, 23, 30).getTime();
const EARLY = new Date(2027, 0, 1, 0, 30).getTime();

test("resetText is local time at both ends of a day", () => {
  assert.equal(resetText(LATE, LATE - 2 * DAY), "Thu 23:30");
  assert.equal(resetText(EARLY, EARLY - 2 * DAY), "Fri 00:30");
  assert.equal(resetText(LATE, LATE - 8 * DAY), "31 Dec");
  assert.equal(resetText(EARLY, EARLY - 8 * DAY), "1 Jan");
});

// The minutes are the same in UTC and in every zone a whole number of hours from it, this Mac's
// among them, so they are read here in one that is not: Kathmandu, 5 hours 45 minutes ahead.
test("resetText and the tooltip read the minutes in local time, in a zone that is no whole hour from UTC", () => {
  const zone = process.env.TZ;
  process.env.TZ = "Asia/Kathmandu";
  try {
    const at = Date.UTC(2026, 11, 3, 4, 0);
    assert.equal(resetText(at, at - 2 * DAY), "Thu 09:45");
    assert.equal(tooltip({ five_hour: reading(10, at, at - HOUR) }, at - HOUR), "5h: 10%, resets Thu 3 Dec 09:45, read <1m ago");
  } finally {
    if (zone === undefined) delete process.env.TZ;
    else process.env.TZ = zone;
  }
  assert.equal(new Date(TUESDAY).getHours(), 9);
});

// --- bands ---

test("band is the context readout's, for every rounded percent", () => {
  for (let percent = 0; percent <= 100; percent++) assert.equal(band(percent), contextBand(percent));
});

test("band names the theme's dim under 70, its working from 70 and its blocked from 90", () => {
  assert.equal(band(0), "dim");
  assert.equal(band(69), "dim");
  assert.equal(band(70), "working");
  assert.equal(band(89), "working");
  assert.equal(band(90), "blocked");
  assert.equal(band(100), "blocked");
});

// --- a limit's row ---

test("limitRows gives a row for each limit held, 5h before Week, lined up by the same fields", () => {
  const held = { seven_day: reading(63, TUESDAY), five_hour: reading(41.5, NOW + 2 * HOUR + 14 * MINUTE) };
  assert.deepEqual(limitRows(held, NOW), [
    { key: "five_hour", label: "5h", passed: false, percent: "42%", fill: 42, tone: "dim", reset: "2h 14m" },
    { key: "seven_day", label: "Week", passed: false, percent: "63%", fill: 63, tone: "dim", reset: "Tue 09:00" },
  ]);
});

test("limitRows puts a further limit after the two, by its key", () => {
  const held = { seven_day_sonnet: reading(9, TUESDAY), monthly: reading(2, NOW + 20 * DAY), seven_day: reading(63, TUESDAY), seven_day_opus: reading(12, TUESDAY), five_hour: reading(41.5, NOW + HOUR) };
  assert.deepEqual(limitRows(held, NOW).map((row) => [row.key, row.label, row.percent, row.reset]), [
    ["five_hour", "5h", "42%", "1h 0m"],
    ["seven_day", "Week", "63%", "Tue 09:00"],
    ["monthly", "Monthly", "2%", "18 Dec"],
    ["seven_day_opus", "Opus", "12%", "Tue 09:00"],
    ["seven_day_sonnet", "Sonnet", "9%", "Tue 09:00"],
  ]);
});

test("limitRows gives the first six limits a row and passes over the rest", () => {
  const held = Object.fromEntries(["zeta", "five_hour", "beta", "alpha", "seven_day", "gamma", "delta", "eta"].map((key) => [key, reading(10, NOW + HOUR)]));
  assert.deepEqual(limitRows(held, NOW).map((row) => row.key), ["five_hour", "seven_day", "alpha", "beta", "delta", "eta"]);
});

test("limitRows gives no row for a limit that is not held", () => {
  assert.deepEqual(limitRows({ seven_day: reading(63, TUESDAY) }, NOW).map((row) => row.key), ["seven_day"]);
  assert.deepEqual(limitRows({}, NOW), []);
});

test("limitRows bands the rounded percent, for the bar and the percent alike", () => {
  const tone = (percent) => limitRows({ five_hour: reading(percent, NOW + HOUR) }, NOW)[0].tone;
  assert.equal(tone(69.4), "dim");
  assert.equal(tone(69.5), "working");
  assert.equal(tone(89.4), "working");
  assert.equal(tone(89.5), "blocked");
});

test("limitRows reads - with an empty bar and no reset text once the limit's own reset has passed, never 0%", () => {
  const held = { five_hour: reading(96, NOW - SECOND), seven_day: reading(63, TUESDAY) };
  assert.deepEqual(limitRows(held, NOW), [
    { key: "five_hour", label: "5h", passed: true, percent: "-", fill: 0, tone: "dim", reset: null },
    { key: "seven_day", label: "Week", passed: false, percent: "63%", fill: 63, tone: "dim", reset: "Tue 09:00" },
  ]);
});

test("limitRows reads the percent up to the reset and - from it on", () => {
  const at = (now) => limitRows({ five_hour: reading(96, NOW) }, now)[0].percent;
  assert.equal(at(NOW - 1), "96%");
  assert.equal(at(NOW), "-");
});

test("limitRows fills the bar to the rounded percent, a whole number of 100", () => {
  assert.equal(limitRows({ five_hour: reading(56.6, NOW + HOUR) }, NOW)[0].fill, 57);
});

test("limitRows reads a true 0% as 0%", () => {
  assert.deepEqual(limitRows({ five_hour: reading(0, NOW + HOUR) }, NOW)[0], { key: "five_hour", label: "5h", passed: false, percent: "0%", fill: 0, tone: "dim", reset: "1h 0m" });
});

// --- the block's height ---

const rowsOf = (...keys) => limitRows(Object.fromEntries(keys.map((key) => [key, reading(10, NOW + HOUR)])), NOW);

test("blockHeight in the full view is the header, a row for each limit and the room under the last, added up", () => {
  assert.equal(blockHeight(rowsOf("five_hour", "seven_day"), false), HEADER + 2 * ROW + FOOT);
  assert.equal(blockHeight(rowsOf("five_hour", "seven_day"), false), 78);
  assert.equal(blockHeight(rowsOf("five_hour"), false), 58);
  assert.equal(blockHeight(rowsOf("five_hour", "seven_day", "seven_day_opus"), false), 98);
});

test("blockHeight in the rail is the one cell's, however many limits are held", () => {
  assert.equal(blockHeight(rowsOf("five_hour"), true), 34);
  assert.equal(blockHeight(rowsOf("five_hour", "seven_day", "seven_day_opus"), true), 34);
});

test("blockHeight is 0 with nothing to show, in the full view and in the rail: no header on its own, and no cell", () => {
  assert.equal(blockHeight([], false), 0);
  assert.equal(blockHeight([], true), 0);
});

test("blockHeight counts a limit that reads -: its row and the rail's cell are drawn", () => {
  const passed = limitRows({ five_hour: reading(41.5, NOW - HOUR, NOW - 2 * HOUR) }, NOW);
  assert.equal(blockHeight(passed, false), 58);
  assert.equal(blockHeight(passed, true), 34);
});

test("moves is only while a reading is held, one at - too: with none held nothing on the readout changes by the clock", () => {
  assert.equal(moves({}), false);
  assert.equal(moves({ five_hour: reading(10, NOW + HOUR) }), true);
  assert.equal(moves({ five_hour: reading(41.5, NOW - HOUR, NOW - 2 * HOUR) }), true);
});

const tree = (block) => ({ id: "root", children: [{ id: "sidebar", children: [{ id: "sidebar-lists", children: [{ id: "spaces" }] }, block, { id: "sidebar-footer" }] }] });

test("ownBlock finds the readout's block in the layout, at any depth", () => {
  const block = { id: "usage", type: "block", content: { mod: "usage" }, size: { px: 78 } };
  assert.equal(ownBlock(tree(block)), block);
});

test("ownBlock is null where the layout has no block of the readout", () => {
  assert.equal(ownBlock(tree({ id: "other", content: { mod: "usage" } })), null);
  assert.equal(ownBlock(tree({ id: "usage", content: { mod: "agents-context" } })), null);
  assert.equal(ownBlock(null), null);
  assert.equal(ownBlock(undefined), null);
});

test("resizeTo is the height when the block's size is another", () => {
  assert.equal(resizeTo({ size: { px: 0 } }, 78, false), 78);
  assert.equal(resizeTo({ size: { px: 78 } }, 0, false), 0);
  assert.equal(resizeTo({ size: { px: 78 } }, 58, false), 58);
});

test("resizeTo is null when the size is the height already: the app is not left writing", () => {
  assert.equal(resizeTo({ size: { px: 78 } }, 78, false), null);
  assert.equal(resizeTo({ size: { px: 0 } }, 0, false), null);
});

test("resizeTo is null while herdr-app check loads the mod", () => {
  assert.equal(resizeTo({ size: { px: 0 } }, 78, true), null);
});

test("resizeTo is null with no block to size, or one sized by weight", () => {
  assert.equal(resizeTo(null, 78, false), null);
  assert.equal(resizeTo({ size: { weight: 1 } }, 78, false), null);
  assert.equal(resizeTo({}, 78, false), null);
});

// --- the rail ---

test("isRail is a sidebar under 160px, as the spaces and agents rails have it", () => {
  const sidebar = (px) => ({ id: "root", children: [{ id: "sidebar", size: { px } }] });
  assert.equal(isRail(sidebar(159)), true);
  assert.equal(isRail(sidebar(76)), true);
  assert.equal(isRail(sidebar(160)), false);
  assert.equal(isRail(sidebar(268)), false);
  assert.equal(isRail({ id: "root", children: [] }), false);
  assert.equal(isRail(null), false);
});

const cell = (held, now = NOW) => railCell(limitRows(held, now));

test("railCell is the fullest of the limits, as a rounded percent in the tone of its band", () => {
  assert.deepEqual(cell({ five_hour: reading(41.5, NOW + HOUR), seven_day: reading(63, TUESDAY) }), { text: "63%", tone: "dim" });
  assert.deepEqual(cell({ five_hour: reading(71.6, NOW + HOUR), seven_day: reading(63, TUESDAY) }), { text: "72%", tone: "working" });
  assert.deepEqual(cell({ five_hour: reading(12, NOW + HOUR), seven_day: reading(63, TUESDAY), seven_day_opus: reading(93, TUESDAY) }), { text: "93%", tone: "blocked" });
});

test("railCell is the one limit held", () => {
  assert.deepEqual(cell({ five_hour: reading(8, NOW + HOUR) }), { text: "8%", tone: "dim" });
});

test("railCell passes over a limit that reads -, though it was the fuller", () => {
  assert.deepEqual(cell({ five_hour: reading(96, NOW - SECOND), seven_day: reading(12, TUESDAY) }), { text: "12%", tone: "dim" });
  assert.deepEqual(cell({ five_hour: reading(5, NOW + HOUR), seven_day: reading(99, NOW - DAY) }), { text: "5%", tone: "dim" });
});

test("railCell reads - with every limit at -, never 0%", () => {
  assert.deepEqual(cell({ five_hour: reading(96, NOW - SECOND), seven_day: reading(63, NOW - HOUR) }), { text: "-", tone: "dim" });
  assert.deepEqual(cell({ seven_day: reading(63, NOW) }), { text: "-", tone: "dim" });
});

test("railCell reads a true 0% as 0%, beside a limit at - too", () => {
  assert.deepEqual(cell({ five_hour: reading(0, NOW + HOUR), seven_day: reading(0.2, TUESDAY) }), { text: "0%", tone: "dim" });
  assert.deepEqual(cell({ five_hour: reading(96, NOW - SECOND), seven_day: reading(0, TUESDAY) }), { text: "0%", tone: "dim" });
});

test("railCell is null with no limit held", () => {
  assert.equal(cell({}), null);
});


// --- the tooltip ---

// Sunday 29 November 2026, 14:32 local time.
const SUNDAY = new Date(2026, 10, 29, 14, 32, 0).getTime();
const AT = SUNDAY - 2 * HOUR - 14 * MINUTE;

test("tooltip gives a limit its percent as given, its reset as a local date and time, and the age of its reading", () => {
  const held = { five_hour: reading(41.5, SUNDAY, AT - 14 * MINUTE) };
  assert.equal(tooltip(held, AT), "5h: 41.5%, resets Sun 29 Nov 14:32, read 14m ago");
});

test("tooltip's reset is local time at both ends of a day", () => {
  assert.equal(tooltip({ five_hour: reading(10, LATE, LATE - HOUR) }, LATE - HOUR), "5h: 10%, resets Thu 31 Dec 23:30, read <1m ago");
  assert.equal(tooltip({ five_hour: reading(10, EARLY, EARLY - HOUR) }, EARLY - HOUR), "5h: 10%, resets Fri 1 Jan 00:30, read <1m ago");
});

test("tooltip writes the age of a reading from under a minute to days", () => {
  const age = (ms) => tooltip({ seven_day: reading(63, TUESDAY, NOW - ms) }, NOW).split(", ").at(-1);
  assert.equal(age(0), "read <1m ago");
  assert.equal(age(59 * SECOND), "read <1m ago");
  assert.equal(age(60 * SECOND), "read 1m ago");
  assert.equal(age(2 * HOUR + 5 * MINUTE), "read 2h 5m ago");
  assert.equal(age(DAY - 1), "read 23h 59m ago");
  assert.equal(age(DAY), "read 1d 0h ago");
  assert.equal(age(3 * DAY + 4 * HOUR + 50 * MINUTE), "read 3d 4h ago");
});

test("tooltip says of a limit at - that no reading has come since its reset, and when that was", () => {
  const held = { five_hour: reading(96, SUNDAY), seven_day: reading(63, TUESDAY, SUNDAY - HOUR) };
  assert.deepEqual(tooltip(held, SUNDAY + 20 * MINUTE).split("\n"), [
    "5h: no reading since its reset, Sun 29 Nov 14:32",
    "Week: 63%, resets Tue 1 Dec 09:00, read 1h 20m ago",
  ]);
});

test("tooltip has a line for each limit shown, in the rows' order, and nothing else", () => {
  const held = { seven_day_opus: reading(12, TUESDAY, AT - MINUTE), seven_day: reading(63, TUESDAY, AT - MINUTE), five_hour: reading(41.5, SUNDAY, AT - MINUTE) };
  assert.deepEqual(tooltip(held, AT).split("\n"), [
    "5h: 41.5%, resets Sun 29 Nov 14:32, read 1m ago",
    "Week: 63%, resets Tue 1 Dec 09:00, read 1m ago",
    "Opus: 12%, resets Tue 1 Dec 09:00, read 1m ago",
  ]);
});

test("tooltip is empty with no limit held", () => {
  assert.equal(tooltip({}, AT), "");
});

test("tooltip has no line for a limit that has no row", () => {
  const held = Object.fromEntries(["a", "b", "c", "d", "e", "f", "g"].map((key) => [key, reading(10, SUNDAY, AT - MINUTE)]));
  assert.equal(tooltip(held, AT).split("\n").length, 6);
});

test("tooltip cannot hold a line past 200 characters, or a line more than its limits: seen with the longest key there can be", () => {
  const key = "x".repeat(32);
  const held = judge({}, JSON.stringify({ rate_limits: { [key]: { used_percentage: 99.123456789012, resets_at: seconds(SUNDAY) } }, written_at: AT - 30 * DAY }), AT);
  const lines = tooltip(held, AT).split("\n");
  assert.equal(lines.length, 1);
  assert.ok(lines[0].length < 100, lines[0]);
});
