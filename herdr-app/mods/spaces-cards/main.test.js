// What main.js draws on a card of what model.js and context.js give it, in Node: stand-ins take the place of Herdr and of
// what draws. How it looks is for a look at the real thing.

import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import { test } from "node:test";

// Every name main.js takes from the app. One it comes to take beside these fails the import, by its name.
const MODULES = {
  herdr: ["spaces", "machines", "panes", "agents", "terminals", "run", "openOverlay", "exec", "hc", "theme", "shared", "setShared", "watchFolder", "window", "layout", "home", "readTextFile", "knownAgents", "checking"],
  "gpui-kit": ["View", "div", "svg"],
  "gpui-base": ["v_flex", "h_flex", "ScrollHandle"],
};
const standIns = Object.fromEntries(Object.entries(MODULES).map(([module, names]) => [module, `data:text/javascript,${encodeURIComponent(names.map((name) => `export const ${name} = globalThis.standIn.${name};`).join("\n"))}`]));
registerHooks({ resolve: (specifier, context, next) => (Object.hasOwn(standIns, specifier) ? { url: standIns[specifier], shortCircuit: true } : next(specifier, context)) });

/** Something drawn: it keeps its colors and what lies in it, and takes every other word of style. */
const element = () => {
  const own = { inside: [] };
  const el = new Proxy({}, {
    get: (_, name) => (name === "own" ? own : (...given) => {
      if (name === "child") own.inside.push(given[0]);
      else if (name === "when") { if (given[0]) given[1](el); }
      else own[name] = given[0];
      return el;
    }),
  });
  return el;
};
const all = (el) => [el.own, ...el.own.inside.flatMap((one) => (one?.own ? all(one) : []))];

globalThis.standIn = { View: class {}, div: element, svg: element, h_flex: element, v_flex: element };
const { default: Spaces } = await import("./main.js");

test("the fullest context on a card is drawn in the color of its band", () => {
  // a theme in which each name is a color of its own
  const theme = new Proxy({}, { get: (_, name) => `the theme's ${name}` });
  const where = { directory: "one", branch: "main", ahead: 0, behind: 0, dirty: false };
  const context = (percent) => all(new Spaces().lineTwo(where, { percent }, theme)).find((el) => el.inside[0] === `${percent}%`)?.text_color;
  assert.deepEqual([42, 74, 93].map(context), ["the theme's dim", "the theme's working", "the theme's blocked"]);
});
