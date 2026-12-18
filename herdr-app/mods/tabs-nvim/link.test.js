// link.js in Node, with no app: a stand-in takes the place of the herdr module, as in nvim.test.js.
// What is held here is what link.js does with model.js's decision: what it asks, what it hands on, and its answer.

import { test } from "node:test";
import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import { HANDOFF, handed } from "./model.js";

// Every call link.js takes from herdr. One it comes to take beside these fails the import below, by its name.
const CALLS = ["exec", "run", "spaces"];
const standIn = `data:text/javascript,${encodeURIComponent(CALLS.map((name) => `export const ${name} = (...given) => globalThis.herdrStandIn.${name}(...given);`).join("\n"))}`;
registerHooks({ resolve: (specifier, context, next) => (specifier === "herdr" ? { url: standIn, shortCircuit: true } : next(specifier, context)) });
const { handleLink } = await import("./link.js");

const TAB = "tbfa983bc68a0068b6a297ee15095ef5e1";
const OTHER_TAB = "tb0123456789abcdef0123456789abcdef";
const FILE = "/repo/sub/./staged.txt";

const click = (link = {}, source = {}) => ({
  link: { kind: "file", raw: "./staged.txt:2:1", path: FILE, line: 2, column: 1, ...link },
  source: { terminal: "t3", machine: null, cwd: "/repo/sub", pane: "p3", tab: TAB, space: "sp1", ...source },
});

/** A made-up window whose shown tab is TAB, with the files that are there, and every call that reaches out. */
const windowOf = (files = [FILE]) => {
  const w = { log: [], storage: new Map(), files, test: null };
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    value: { getItem: (key) => w.storage.get(key) ?? null, setItem: (key, text) => { w.log.push(`store ${key}`); w.storage.set(key, String(text)); } },
  });
  globalThis.herdrStandIn = {
    spaces: () => [
      { id: "sp0", machine: null, active: false, tabs: [{ id: OTHER_TAB, active: true }] },
      { id: "sp1", machine: null, active: true, tabs: [{ id: "tbleft", active: false }, { id: TAB, active: true }] },
    ],
    run: (name, given) => {
      w.log.push(given === undefined ? name : `${name} ${JSON.stringify(given)}`);
      return null;
    },
    exec: async (command, given = []) => {
      w.log.push(`${command} ${given.join(" ")}`);
      if (w.test) return w.test();
      if (command === "test" && given[0] === "-f") return { code: w.files.includes(given[1]) ? 0 : 1, stdout: "", stderr: "" };
      throw new Error(`${command}: not found`);
    },
  };
  return w;
};

test("a click on a file's path is handed to the tab bar, the click first and then the mod's command, and is handled", async () => {
  const w = windowOf();
  assert.equal(await handleLink(click()), "handled");
  assert.deepEqual(w.log, [`test -f ${FILE}`, `store ${HANDOFF.key}`, `tabs-nvim.${HANDOFF.command}`]);
  assert.deepEqual(handed(w.storage.get(HANDOFF.key)), { path: FILE, line: 2, column: 1, tab: TAB, terminal: "t3", folder: "/repo/sub" });
});

test("a click with no line is handed over with none", async () => {
  const w = windowOf();
  assert.equal(await handleLink(click({ line: undefined, column: undefined })), "handled");
  assert.deepEqual(handed(w.storage.get(HANDOFF.key)), { path: FILE, line: null, column: null, tab: TAB, terminal: "t3", folder: "/repo/sub" });
});

test("a click the decision passes is passed with nothing asked, kept or run", async () => {
  const w = windowOf();
  for (const one of [click({ path: null }), click({ path: "/repo/pic.png" }), click({}, { machine: "vps" }), click({}, { tab: null }), { link: { kind: "url", raw: "https://x.dev", url: "https://x.dev" }, source: click().source }]) {
    assert.equal(await handleLink(one), "pass");
  }
  assert.deepEqual(w.log, []);
});

test("the shown tab is the shown space's: a click in a terminal of another tab passes", async () => {
  const w = windowOf();
  assert.equal(await handleLink(click({}, { tab: OTHER_TAB })), "pass");
  assert.equal(await handleLink(click({}, { tab: "tbleft" })), "pass");
  assert.deepEqual(w.log, []);
});

test("a click passes while the window shows no tab, or no space", async () => {
  const w = windowOf();
  for (const spaces of [[], [{ id: "sp1", machine: null, active: true, tabs: [{ id: TAB, active: false }] }]]) {
    globalThis.herdrStandIn.spaces = () => spaces;
    assert.equal(await handleLink(click()), "pass");
  }
  assert.deepEqual(w.log, []);
});

test("a click on a directory, or on a path with no file at it, passes: nothing is kept or run", async () => {
  const w = windowOf([]);
  assert.equal(await handleLink(click({ path: "/repo/sub" })), "pass");
  assert.equal(await handleLink(click({ path: "/repo/gone.txt" })), "pass");
  assert.deepEqual(w.log, ["test -f /repo/sub", "test -f /repo/gone.txt"]);
  assert.equal(w.storage.size, 0);
});

test("a click passes where the file could not be looked for", async () => {
  const w = windowOf();
  w.test = () => { throw new Error("timed out"); };
  assert.equal(await handleLink(click()), "pass");
  w.test = () => ({ code: 2, stdout: "", stderr: "test: bad\n" });
  assert.equal(await handleLink(click()), "pass");
  assert.equal(w.storage.size, 0);
  assert.equal(w.log.filter((line) => line.startsWith("tabs-nvim.")).length, 0);
});

test("the path is looked for as one word, whatever it holds", async () => {
  const path = "/repo/it's a -f $(x) `y`; z.txt";
  const w = windowOf([path]);
  let words;
  const exec = globalThis.herdrStandIn.exec;
  globalThis.herdrStandIn.exec = (command, given) => { words = [command, ...given]; return exec(command, given); };
  assert.equal(await handleLink(click({ path })), "handled");
  assert.deepEqual(words, ["test", "-f", path]);
});
