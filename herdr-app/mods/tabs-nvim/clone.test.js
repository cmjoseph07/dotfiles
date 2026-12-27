import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { codeIn, namesMod } from "../../upstream/drift.js";

// This mod is the shipped tab bar with its own lines, merged at each uptake: these read its main.js, and the
// snapshot of the version it was last merged with, as text.
const lines = (path) => readFileSync(new URL(path, import.meta.url), "utf8").split("\n");
const clone = lines("./main.js");
const snapshot = lines("../../upstream/mods/tabs/main.js");

// The lines of each file the other does not have, in order: the longest run of lines both have, in the same
// order, is what they share.
const apart = (ours, theirs) => {
  const shared = Array.from({ length: ours.length + 1 }, () => new Array(theirs.length + 1).fill(0));
  for (let i = ours.length - 1; i >= 0; i--)
    for (let j = theirs.length - 1; j >= 0; j--) shared[i][j] = ours[i] === theirs[j] ? shared[i + 1][j + 1] + 1 : Math.max(shared[i + 1][j], shared[i][j + 1]);
  const own = [], gone = [];
  let i = 0, j = 0;
  while (i < ours.length && j < theirs.length) {
    if (ours[i] === theirs[j]) { i++; j++; }
    else if (shared[i + 1][j] >= shared[i][j + 1]) own.push(ours[i++]);
    else gone.push(theirs[j++]);
  }
  return { own: [...own, ...ours.slice(i)], gone: [...gone, ...theirs.slice(j)] };
};
const { own, gone } = apart(clone, snapshot);

// The clone's own lines: its imports, the commands of a tab's Neovim, which end init, and the press and the
// light of the buttons, with the third, IDE. Every other line is Herdr's, so a newer shipped tab bar merges
// in cleanly. A line added here is a line the next merge carries.
const OWN = [
  'import { spaces, panes, run, openOverlay, theme, window, shared, layout, settings, nextCommand, checking, terminals } from "herdr";',
  'import { tabNvim } from "./nvim.js";',
  'import { lights } from "./model.js";',
  "  init(_props, cx) {",
  "    if (checking()) return;",
  "    // The commands of a tab's Neovim: a press of a view, herdr-app do tabs-nvim.files, and a link from link.js.",
  "    this.nvim = tabNvim(cx);",
  "    cx.spawn(async (cx) => {",
  "      for (;;) this.nvim.command(await nextCommand(), cx);",
  "    });",
  "    // A button is lit while the shown tab's Neovim is shown on its view, or while the tab has the changes, and dim where a press can open nothing.",
  "    const { lit, dim } = lights(space, panes(), terminals());",
  "      const on = lit === id;",
  "        .text_size(12).bg(on ? t.selected : t.chrome).text_color(on ? t.foreground : dim ? t.dim : t.muted)",
  '        .hover(s => dim ? s : s.bg(t.hover)).on_mouse_down("left", stop)',
  "        .on_click((_e, cx) => cx.spawn(cx => this.nvim.press(id, cx))).child(svg(icon).size(14)).child(label);",
  '      .child(panelButton("ide", "IDE", "mods/tabs-nvim/ide.svg"))',
];

// The snapshot's lines the clone stands changed in. One that Herdr changes is carried by hand at its uptake.
const GONE = [
  'import { spaces, panes, run, openOverlay, theme, window, shared, layout, settings } from "herdr";',
  "  init() {",
  "      const on = panel && !panel.hidden && body?.active === id;",
  "        .text_size(12).bg(on ? t.selected : t.chrome).text_color(on ? t.foreground : t.muted)",
  '        .hover(s => s.bg(t.hover)).on_mouse_down("left", stop)',
  "        .on_click(() => {",
  '          if (on) run("layout.hide", { id: "panel" });',
  '          else { run("layout.select", { stack: "panel-body", child: id }); run("layout.show", { id: "panel" }); }',
  "        }).child(svg(icon).size(14)).child(label);",
];

test("main.js with its own lines taken out is the snapshot's lines", () => {
  assert.deepEqual(own, OWN);
});

test("the snapshot's lines main.js does not have are the ones it stands changed in", () => {
  assert.deepEqual(gone, GONE);
});

// Taken code names this mod where Herdr's names the shipped one, in every file the mod runs.
// Its tests are left out: they read the snapshot, under the shipped name. codeIn lists the
// folder as drift lists a mod folder, never walking into a link, and reads only regular files.
const code = codeIn(import.meta.dirname);

// The checks below pass on a scan that read nothing: this one shows it read the mod.
test("the scan reads main.js, the file this mod runs", () => {
  assert.ok(code.some(({ file }) => file === "main.js"), `the scan read ${code.length} files, not main.js`);
});

// What is not a regular file is listed unread, whatever its name: the scan cannot say what it names.
test("every file this mod could run is a file the scan read", () => {
  assert.deepEqual(code.filter(({ text }) => text === null).map(({ file }) => file), []);
});

// The shipped mod this one stands in for, as mod.clone recorded it: never typed here.
const shipped = JSON.parse(readFileSync(new URL("./mod.json", import.meta.url), "utf8")).cloned_from.name;

// The clone draws the shipped tab bar's pictures by their shipped paths, on Herdr's own lines: it has no copy
// of them. Any other line that names the shipped mod means this one, and opens or reads the wrong mod.
test(`no file this mod runs names the shipped mod it was cloned from, ${shipped}, but where the snapshot draws its pictures`, () => {
  const names = namesMod(shipped);
  const pictures = snapshot.filter((line) => names.test(line) && line.includes(".svg"));
  assert.notEqual(pictures.length, 0, "the snapshot draws no picture of its own");
  const named = code.flatMap(({ file, text }) => (text ?? "").split("\n").filter((line) => names.test(line) && !pictures.includes(line)).map((line) => `${file}: ${line.trim()}`));
  assert.deepEqual(named, []);
});
