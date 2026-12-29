// What main.js draws of a feed, in Node: stand-ins take the place of Herdr and of what draws. How it looks is for a look
// at the real thing.

import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import { test } from "node:test";

// Every name main.js takes from the app. One it comes to take beside these fails the import, by its name.
const MODULES = {
  herdr: ["checking", "home", "layout", "props", "readTextFile", "run", "theme"],
  "gpui-kit": ["View", "div"],
  "gpui-base": ["h_flex", "v_flex"],
};
const standIns = Object.fromEntries(Object.entries(MODULES).map(([module, names]) => [module, `data:text/javascript,${encodeURIComponent(names.map((name) => `export const ${name} = globalThis.standIn.${name};`).join("\n"))}`]));
registerHooks({ resolve: (specifier, context, next) => (Object.hasOwn(standIns, specifier) ? { url: standIns[specifier], shortCircuit: true } : next(specifier, context)) });

/** Something drawn: it keeps its colors and what lies in it, and takes every other word of style. */
const element = () => {
  const own = { inside: [] };
  const el = new Proxy({}, {
    get: (_, name) => (name === "own" ? own : (...given) => {
      if (name === "child") own.inside.push(given[0]);
      else if (name === "children") own.inside.push(...given[0]);
      else own[name] = given[0];
      return el;
    }),
  });
  return el;
};
const all = (el) => [el.own, ...el.own.inside.flatMap((one) => (one?.own ? all(one) : []))];

// A theme in which each name is a color of its own, and a sidebar as wide as a case has it.
const host = { sidebar: 268, feed: null };
globalThis.standIn = {
  View: class {}, div: element, h_flex: element, v_flex: element,
  checking: () => false, home: () => "/home", props: () => null, run: () => {}, readTextFile: async () => host.feed,
  layout: () => ({ id: "sidebar", size: { px: host.sidebar } }), theme: () => new Proxy({}, { get: (_, name) => `the theme's ${name}` }),
};
globalThis.localStorage = { getItem: () => null, setItem: () => {} };
const { default: Usage } = await import("./main.js");

/** All that is drawn of limits that are this full, each by its key. */
const drawn = async (limits) => {
  const now = Date.now();
  const rate_limits = Object.fromEntries(Object.entries(limits).map(([key, used_percentage]) => [key, { used_percentage, resets_at: now / 1000 + 9000 }]));
  host.feed = JSON.stringify({ rate_limits, written_at: now });
  const readout = new Usage();
  const reads = [];
  readout.init(null, { notify: () => {}, timer: { every: () => {} }, spawn: (fn) => reads.push(fn({ notify: () => {} })) });
  await Promise.all(reads);
  return all(readout.render());
};

const BANDS = { five_hour: 42, seven_day: 75.4, seven_day_opus: 93 };

test("a limit's bar and its percent are drawn in the color of its band", async () => {
  host.sidebar = 268;
  const parts = await drawn(BANDS);
  const bars = parts.filter((el) => /%$/.test(el.w ?? "")).map((el) => [el.w, el.bg]);
  const percents = parts.filter(({ inside: [text] }) => typeof text === "string" && /^\d+%$/.test(text)).map((el) => [el.inside[0], el.text_color]);
  const colors = [["42%", "the theme's dim"], ["75%", "the theme's working"], ["93%", "the theme's blocked"]];
  assert.deepEqual({ bars, percents }, { bars: colors, percents: colors });
});

test("the rail's cell is drawn in the color of the fullest limit's band", async () => {
  host.sidebar = 60;
  const cell = async (limits) => { const [frame] = await drawn(limits); return [frame.inside[0], frame.text_color]; };
  const { five_hour, seven_day } = BANDS;
  assert.deepEqual(
    [await cell({ five_hour }), await cell({ five_hour, seven_day }), await cell(BANDS)],
    [["42%", "the theme's dim"], ["75%", "the theme's working"], ["93%", "the theme's blocked"]],
  );
});
