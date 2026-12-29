// The look, Rosé Pine (docs/ranch/SPEC.md, "One look, Rosé Pine"): the one table of its colors, and the five files that
// write one held to it. All else that is drawn names a color of Herdr's theme or of the terminal.
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

// The palette's main variant with a frame added and two tones lifted, `muted` and `pine`, whose own values are too dark
// for words.
const TONE = {
  frame: "#12101a",
  base: "#191724",
  surface: "#1f1d2e",
  overlay: "#26233a",
  highlight_med: "#403d52",
  highlight_high: "#524f67",
  muted: "#817e99",
  subtle: "#908caa",
  text: "#e0def4",
  love: "#eb6f92",
  gold: "#f6c177",
  rose: "#ebbcba",
  pine: "#3e8fb0",
  foam: "#9ccfd8",
  iris: "#c4a7e7",
};

// The 16 colors of a terminal, each at its number.
const COLORED = ["love", "pine", "gold", "foam", "iris", "rose", "text"];
const TERMINAL = ["overlay", ...COLORED, "muted", ...COLORED].map((tone) => TONE[tone]);

const channels = (color) => [1, 3, 5].map((at) => Number.parseInt(color.slice(at, at + 2), 16));
const digits = (value) => Math.round(value).toString(16).padStart(2, "0");
/** What is seen where `part` of a color lies on another. */
const laid = (color, part, on) =>
  `#${channels(on).map((under, at) => digits(under + (channels(color)[at] - under) * part)).join("")}`;

// The tints of a diff, on the pane's background.
const TINT = {
  "a line that came": laid(TONE.foam, 0.1, TONE.base),
  "a line that went": laid(TONE.love, 0.12, TONE.base),
  "words that came": laid(TONE.foam, 0.2, TONE.base),
  "words that went": laid(TONE.love, 0.25, TONE.base),
  "a changed line, side by side": laid(TONE.rose, 0.1, TONE.base),
  "words that changed in it": laid(TONE.rose, 0.2, TONE.base),
};

// What Herdr's file lets the ground show through: a row under the pointer, the picked one, a divider.
const SEE_THROUGH = [
  [TONE.highlight_med, 0.35],
  [TONE.highlight_med, 0.6],
  [TONE.highlight_high, 0.5],
].map(([color, part]) => color + digits(255 * part));

// What Claude Code's file has besides: two dimmed tints of a diff, at half of a line's part, and two of its names for a
// subagent, each half of two tones.
const MIXED = [
  laid(TONE.foam, 0.05, TONE.base),
  laid(TONE.love, 0.06, TONE.base),
  laid(TONE.gold, 0.5, TONE.love),
  laid(TONE.foam, 0.5, TONE.iris),
];

const REPO = fileURLToPath(new URL("../../", import.meta.url));
const read = (path) => readFileSync(join(REPO, path), "utf8");
/** The files git tracks below a folder, but for one that is gone from the disk and not yet from git. */
const tracked = (folder) =>
  execFileSync("git", ["-C", REPO, "ls-files", "-z", "--", folder], { encoding: "utf8" })
    .split("\0")
    .filter((path) => path && existsSync(join(REPO, path)));

/** Every color a text writes: all that a quote with a # begins, as one may have a digit too few, and one with no quote. */
const written = (text) => text.match(/(?<=["'])#[^"']*|#[0-9a-f]{3,}/gi) ?? [];

function onlyOfTheTable(text, ...more) {
  const table = [...Object.values(TONE), ...more];
  const colors = written(text);
  assert.notEqual(colors.length, 0, "no color is written");
  assert.deepEqual(colors.filter((color) => !table.includes(color.toLowerCase())), []);
}

/** The contrast of two colors, as WCAG counts it. */
function contrast(...pair) {
  const [dark, light] = pair
    .map((color) => {
      const [red, green, blue] = channels(color).map((value) =>
        value / 255 <= 0.04045 ? value / 255 / 12.92 : ((value / 255 + 0.055) / 1.055) ** 2.4,
      );
      return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
    })
    .sort((a, b) => a - b);
  return (light + 0.05) / (dark + 0.05);
}

test("every tone of words is read on the pane and on the frame, and every color of code on every tint", () => {
  const words = [...COLORED, "subtle", "muted"];
  const code = [...COLORED, "subtle"];
  const pairs = [
    ...words.flatMap((tone) => ["base", "frame"].map((on) => [tone, on, contrast(TONE[tone], TONE[on]), 4.5])),
    ...code.flatMap((tone) => Object.entries(TINT).map(([on, tint]) => [tone, on, contrast(TONE[tone], tint), 3])),
  ];
  assert.deepEqual(pairs.filter(([, , ratio, least]) => ratio < least), []);
});

test("Herdr's theme has the table's colors alone, and a terminal's 16 in their order", () => {
  const theme = read("herdr-app/themes/rose-pine.json");
  onlyOfTheTable(theme, ...SEE_THROUGH);
  assert.deepEqual(JSON.parse(theme).ansi, TERMINAL);
});

test("Neovim's theme.lua has the table's colors alone", () => {
  onlyOfTheTable(read("nvim/lua/plugins/theme.lua"));
});

test("lazygit's config has the table's colors alone", () => {
  onlyOfTheTable(read("lazygit/config.yml"));
});

// Found by the name the layout gives it, so a layout that names none, as after a new clone of the shipped one, fails too.
test("the picture of the Ranch tile in Settings has the table's colors alone", () => {
  const { preview } = JSON.parse(read("herdr-app/layouts/Ranch.json"));
  onlyOfTheTable(read(join("herdr-app", preview)));
});

const CLAUDE = "claude-code/rose-pine.json";
test("Claude Code's theme has the table's colors alone", () => {
  onlyOfTheTable(read(CLAUDE), ...Object.values(TINT), ...MIXED);
});

// Claude Code draws with the one in ~/.claude: a link on the Windows PC, and on the Mac a file of its own.
const DRAWN = join(homedir(), ".claude/themes/rose-pine.json");
test("the theme Claude Code has on this machine is the repo's", { skip: !existsSync(DRAWN) && "~/.claude/themes/rose-pine.json is not on this machine" }, () => {
  assert.equal(readFileSync(DRAWN, "utf8"), read(CLAUDE));
});

test("no mod of this repo writes a color but the one that is clear", () => {
  const found = tracked("herdr-app/mods").flatMap((path) =>
    (read(path).match(/#[0-9a-f]{3,8}(?!\w)/gi) ?? []).filter((color) => color !== "#00000000").map((color) => `${path}: ${color}`),
  );
  assert.deepEqual(found, []);
});

test("no fish file of this repo writes a color by its six digits", () => {
  const found = tracked("fish").flatMap((path) =>
    (read(path).match(/(?<![^\s=:#"'(,])[0-9a-f]{6}(?![^\s"'),])/gi) ?? []).map((color) => `${path}: ${color}`),
  );
  assert.deepEqual(found, []);
});
