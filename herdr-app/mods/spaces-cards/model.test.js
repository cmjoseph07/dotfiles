import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { CLEAN, MENU_GAP, PATH, PATH_GLYPH, afterLook, age, base, cardLineTwo, cardState, cardTitle, cardTooltip, checkout, checkoutsAfter, dirtyAfter, drawnCards, dropPlace, elapsed, foldsAfter, gitInfo, givesUpPointer, groupKey, highestContext, menuAskDue, mostUrgent, overlayShown, plannedMoves, readableBranch, releaseClicks, reveal, rolledUp, scrolledUnder, standing, tellingTitle, unopened, visualOrder, worktreeAgent } from "./model.js";
import { describe as contextLine } from "./context.js";

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

const claude = { name: "Claude Code", key: "claude" };
const agent = (title, extra = {}) => ({ address: "t4", tab: "tab1", title, program: claude, seq: 1, ...extra });
const space = (extra = {}) => ({ name: "lanternhall", named: false, tabs: [{ id: "tab1", name: "1", named: false, active: true }], ...extra });

test("readableBranch drops the prefix and reads as a sentence", () => {
  assert.equal(readableBranch("feat/analyze-in-daemon"), "Analyze in daemon");
  assert.equal(readableBranch("fix/ui/long_branch-name"), "Long branch name");
  assert.equal(readableBranch("main"), "Main");
});

test("readableBranch keeps a branch that has no readable leaf", () => {
  assert.equal(readableBranch("feat/"), "feat/");
  assert.equal(readableBranch("--"), "--");
});

test("base is the last folder of a path", () => {
  assert.equal(base("/Users/me/Development/lanternhall"), "lanternhall");
  assert.equal(base("/Users/me/Development/lanternhall/"), "lanternhall");
});

test("base of no folder, or of the root, is empty", () => {
  assert.equal(base(""), "");
  assert.equal(base("/"), "");
});

test("tellingTitle keeps what the agent says it is doing", () => {
  assert.equal(tellingTitle(agent("Fix the login redirect")), "Fix the login redirect");
});

test("tellingTitle drops the status glyph an agent puts before its title", () => {
  assert.equal(tellingTitle(agent("✳ Fix the login redirect")), "Fix the login redirect");
  assert.equal(tellingTitle(agent("⠋ - Thinking about cards")), "Thinking about cards");
  assert.equal(tellingTitle(agent("[ ! ] Review the diff")), "Review the diff");
  assert.equal(tellingTitle(agent("[ . ] Review the diff")), "Review the diff");
  assert.equal(tellingTitle(agent("[web] login")), "[web] login");
});

test("tellingTitle keeps a title that starts with a curly opening quote, and trims what follows it", () => {
  assert.equal(tellingTitle(agent("“Quoted” title")), "“Quoted” title");
  assert.equal(tellingTitle(agent("Fix login  ")), "Fix login");
});

test("tellingTitle is one line of plain text, whatever the program in the terminal wrote", () => {
  assert.equal(tellingTitle(agent("Fix login\nContext 3%")), "Fix login Context 3%");
  assert.equal(tellingTitle(agent("Fix\t the \u0007 login")), "Fix the login");
  assert.equal(tellingTitle(agent("Fix \u202elogin\u2069")), "Fix login");
  assert.equal(tellingTitle(agent("Ship 👨‍👩‍👧 mode")), "Ship 👨‍👩‍👧 mode");
  assert.equal(tellingTitle(agent("x".repeat(5000))).length, 200);
});

test("tellingTitle rejects a path", () => {
  assert.equal(tellingTitle(agent("~/Development/lanternhall")), "");
  assert.equal(tellingTitle(agent("/Users/me/code")), "");
  assert.equal(tellingTitle(agent("✳ ~/Development")), "");
  assert.equal(tellingTitle(agent("C:\\Users\\me")), "");
});

test("tellingTitle rejects the terminal's own address", () => {
  assert.equal(tellingTitle(agent("t4")), "");
});

test("tellingTitle rejects the program's name and key", () => {
  assert.equal(tellingTitle(agent("Claude Code")), "");
  assert.equal(tellingTitle(agent("✳ Claude Code")), "");
  assert.equal(tellingTitle(agent("claude")), "");
  assert.equal(tellingTitle(agent("Claude")), "");
});

test("tellingTitle rejects anything containing @", () => {
  assert.equal(tellingTitle(agent("me@macbook: ~/code")), "");
});

test("tellingTitle rejects an empty or missing title", () => {
  assert.equal(tellingTitle(agent("")), "");
  assert.equal(tellingTitle(agent(null)), "");
  assert.equal(tellingTitle(agent("✳ ")), "");
  assert.equal(tellingTitle(undefined), "");
});

for (const [title, telling] of [
  ["🔴 login", "🔴 login"],
  ["❤️ deploy", "❤️ deploy"],
  ["· 🔴 login", "🔴 login"],
  ["🇩🇪 release", "🇩🇪 release"],
  ["🚀", "🚀"],
  ["#⃣ deploy", "#⃣ deploy"],
  ["✋Needs", "✋Needs"],
]) {
  test(`tellingTitle keeps the emoji a title starts with, as the agents list does: "${title}"`, () => {
    assert.equal(tellingTitle(agent(title)), telling);
  });
}

for (const [title, telling] of [
  ["✋ Needs input", "Needs input"],
  ["✋️ Needs input", "Needs input"],
  ["⏳ Waiting on CI", "Waiting on CI"],
]) {
  test(`tellingTitle drops a status mark that is an emoji: "${title}"`, () => {
    assert.equal(tellingTitle(agent(title)), telling);
  });
}

// The title rule is the shipped agents list's, copied by hand: these read the regexes that
// agents-context/main.js runs and compare them with the ones this mod runs.
const agentsList = readFileSync(new URL("../agents-context/main.js", import.meta.url), "utf8").split("\n");

// The regex literals on a line of source, in order. One starts at a / that follows (, = or
// a comma, and ends at the next / outside a character class and not escaped.
function regexLiterals(line) {
  const found = [];
  for (let start = 0; start < line.length; start++) {
    if (line[start] !== "/" || !/[(=,]\s*$/.test(line.slice(0, start))) continue;
    let end = start + 1;
    for (let inClass = false; end < line.length && (inClass || line[end] !== "/"); end++) {
      if (line[end] === "\\") end++;
      else if (line[end] === "[") inClass = true;
      else if (line[end] === "]") inClass = false;
    }
    const flags = /^[a-z]*/.exec(line.slice(end + 1))[0];
    found.push(new RegExp(line.slice(start + 1, end), flags));
    start = end + flags.length;
  }
  return found;
}

// The regexes on the one line of the agents list that `holds` picks. A line that is gone or
// doubled, or holds another count of regexes, is a rule that moved: a rule to look at.
function tied(holds, count) {
  const lines = agentsList.filter(holds);
  assert.equal(lines.length, 1, `${lines.length} lines of agents-context/main.js match, not 1`);
  const found = regexLiterals(lines[0]);
  assert.equal(found.length, count, `${found.length} regexes on that line, not ${count}: ${lines[0].trim()}`);
  return found;
}
const cleanLine = (line) => line.startsWith("const clean =");
const pathLine = (line) => line.trimStart().startsWith("const path =") && line.includes(".test(");
const spelled = (regex) => [regex.source, regex.flags];

test("the regex tellingTitle cleans a title with is the agents list's", () => {
  const [clean] = tied(cleanLine, 1);
  assert.deepEqual(spelled(CLEAN), spelled(clean));
});

test("the regex tellingTitle tests for a path with is the agents list's", () => {
  const [path] = tied(pathLine, 2);
  assert.deepEqual(spelled(PATH), spelled(path));
});

test("the regex tellingTitle drops a status glyph with before the path test is the agents list's", () => {
  const [, glyph] = tied(pathLine, 2);
  assert.deepEqual(spelled(PATH_GLYPH), spelled(glyph));
});

test("title rule 1: the name the user typed for the space wins", () => {
  const title = cardTitle({
    space: space({ name: "Billing rewrite", named: true }),
    agents: [agent("Fix the login redirect")],
    branch: "feat/analyze-in-daemon",
    folder: "/Users/me/lanternhall",
  });
  assert.equal(title, "Billing rewrite");
});

test("title rule 1: a tab the user named wins when the space is unnamed", () => {
  const tabs = [{ name: "1", named: false, active: false }, { name: "fix login", named: true, active: false }];
  const title = cardTitle({ space: space({ tabs }), agents: [agent("Refactor the parser")], branch: "main", folder: "/Users/me/lanternhall" });
  assert.equal(title, "fix login");
});

test("title rule 1: among named tabs the shown one wins", () => {
  const tabs = [{ name: "fix login", named: true, active: false }, { name: "ship cards", named: true, active: true }];
  assert.equal(cardTitle({ space: space({ tabs }), agents: [], branch: null, folder: "/Users/me/lanternhall" }), "ship cards");
});

// The + menu names a new agent's tab after its program: nobody typed that.
const menuTab = { id: "tab1", name: "Claude Code", named: true, active: true };

test("title rule 1 skips a tab named after the agent the + menu started in it", () => {
  const agents = [agent("✳ Build the card sidebar", { tab: "tab1" })];
  assert.equal(cardTitle({ space: space({ tabs: [menuTab] }), agents, branch: "feat/analyze-in-daemon", folder: "/Users/me/lanternhall" }), "Build the card sidebar");
});

test("title rule 1 skips such a tab down to the branch when its agent's title is not telling", () => {
  const agents = [agent("Claude Code", { tab: "tab1" })];
  assert.equal(cardTitle({ space: space({ tabs: [menuTab] }), agents, branch: "feat/analyze-in-daemon", folder: "/Users/me/lanternhall" }), "Analyze in daemon");
});

test("title rule 1 skips such a tab for a tab the user did name", () => {
  const tabs = [menuTab, { id: "tab2", name: "fix login", named: true, active: false }];
  const agents = [agent("✳ Build the card sidebar", { tab: "tab1" })];
  assert.equal(cardTitle({ space: space({ tabs }), agents, branch: "main", folder: "/Users/me/lanternhall" }), "fix login");
});

test("title rule 1 keeps a tab the user named like a program the + menu does not start", () => {
  const tabs = [{ id: "tab1", name: "Lazygit", named: true, active: true }];
  const agents = [agent("✳ Build the card sidebar", { tab: "tab2" })];
  assert.equal(cardTitle({ space: space({ tabs }), agents, branch: "main", folder: "/Users/me/lanternhall", menuNames: new Set(["Claude Code", "Codex"]) }), "Lazygit");
});

test("title rule 1 passes over a name with nothing to draw", () => {
  const tabs = [{ id: "tab1", name: "\u0007", named: true, active: true }];
  assert.equal(cardTitle({ space: space({ name: "\n", named: true, tabs }), agents: [], branch: "main", folder: "/Users/me/lanternhall" }), "Main");
});

// A name with a line break and a mark that turns the text after it around.
const odd = "a\nb\u202e";

test("cardTitle is one line of plain text, whichever rule gives it", () => {
  const folder = "/Users/me/lanternhall";
  assert.equal(cardTitle({ space: space({ name: odd, named: true }), agents: [], branch: "main", folder }), "a b");
  assert.equal(cardTitle({ space: space({ tabs: [{ id: "tab1", name: odd, named: true, active: true }] }), agents: [], branch: "main", folder }), "a b");
  assert.equal(cardTitle({ space: space(), agents: [], branch: null, folder: `/Users/me/${odd}` }), "a b");
  assert.equal(cardTitle({ space: space({ name: odd }), agents: [], branch: null, folder: "" }), "a b");
});

test("a space outside a repo with no agent and no typed name is titled by its folder on both lines", () => {
  for (const [name, folder] of [["notes", "/Users/me/notes"], ["out-a", "/tmp/out-a/"]]) {
    const unnamed = space({ name });
    const title = cardTitle({ space: unnamed, agents: [], branch: null, folder });
    assert.equal(title, name);
    assert.equal(cardLineTwo({ space: unnamed, git: null, nested: false, folder }).directory, title);
  }
});

// The names the + menu gives the tabs it makes, as main.js learns them from knownAgents().
const menuNames = new Set(["Claude Code", "Codex"]);

test("title rule 1 skips a tab the + menu named once its agent is gone, or before it reports", () => {
  assert.equal(cardTitle({ space: space({ tabs: [menuTab] }), agents: [], branch: "feat/analyze-in-daemon", folder: "/Users/me/lanternhall", menuNames }), "Analyze in daemon");
});

test("title rule 1 skips a tab the + menu named when another program runs in it", () => {
  const agents = [agent("✳ Review the diff", { tab: "tab1", program: { name: "Codex", key: "codex" } })];
  assert.equal(cardTitle({ space: space({ tabs: [menuTab] }), agents, branch: "main", folder: "/Users/me/lanternhall", menuNames }), "Review the diff");
});

test("title rule 1 keeps a typed tab name the + menu never gives", () => {
  const tabs = [{ id: "tab1", name: "fix login", named: true, active: true }];
  assert.equal(cardTitle({ space: space({ tabs }), agents: [], branch: "main", folder: "/Users/me/lanternhall", menuNames }), "fix login");
});

test("title rule 2: the most recently active agent's telling title", () => {
  const agents = [
    agent("✳ Refactor the parser", { address: "t1", seq: 3 }),
    agent("✳ Build the card sidebar", { address: "t4", seq: 9 }),
    agent("✳ Write the changelog", { address: "t6", seq: 5 }),
  ];
  assert.equal(cardTitle({ space: space(), agents, branch: "feat/analyze-in-daemon", folder: "/Users/me/lanternhall" }), "Build the card sidebar");
});

test("title rule 2 gives way when the most recent agent's title is not telling", () => {
  for (const title of ["~/Development/lanternhall", "t9", "Claude Code", "claude", "me@macbook"]) {
    const agents = [agent("✳ Refactor the parser", { address: "t1", seq: 3 }), agent(title, { address: "t9", seq: 9 })];
    assert.equal(cardTitle({ space: space(), agents, branch: "feat/analyze-in-daemon", folder: "/Users/me/lanternhall" }), "Analyze in daemon", title);
  }
});

test("title rule 2: of two agents equally recent, the first one's title", () => {
  const agents = [agent("✳ Refactor the parser", { address: "t1", seq: 4 }), agent("✳ Write the docs", { address: "t2", seq: 4 })];
  assert.equal(cardTitle({ space: space(), agents, branch: "main", folder: "/Users/me/lanternhall" }), "Refactor the parser");
});

test("title rule 3: the branch, made readable", () => {
  assert.equal(cardTitle({ space: space(), agents: [], branch: "feat/analyze-in-daemon", folder: "/Users/me/lanternhall" }), "Analyze in daemon");
});

test("title rule 4: the folder name, outside a repo or on a detached head", () => {
  assert.equal(cardTitle({ space: space({ name: "~" }), agents: [], branch: null, folder: "/Users/me" }), "me");
  assert.equal(cardTitle({ space: space(), agents: [agent("claude")], branch: null, folder: "/Users/me/notes/" }), "notes");
});

test("title rule 4 falls back to the space's name when it has no folder", () => {
  assert.equal(cardTitle({ space: space({ name: "~" }), agents: [], branch: null, folder: "" }), "~");
});

const codex = { name: "Codex", key: "codex" };
const tooltip = (extra = {}) => cardTooltip({
  title: "Build the card sidebar",
  folder: "/Users/me/lanternhall",
  branch: "feat/a-very-long-branch-name-that-the-card-cuts-in-the-middle",
  agents: [agent("a"), agent("b", { program: codex })],
  context: "Context 82% - 164k of 200k tokens",
  ...extra,
});

test("cardTooltip lists the full title, the folder, the full branch, the agents' programs and the context reading, in that order", () => {
  assert.equal(tooltip(), [
    "Build the card sidebar",
    "/Users/me/lanternhall",
    "feat/a-very-long-branch-name-that-the-card-cuts-in-the-middle",
    "Claude Code, Codex",
    "Context 82% - 164k of 200k tokens",
  ].join("\n"));
});

test("cardTooltip leaves out each line with nothing to say, and keeps the order of the rest", () => {
  assert.equal(tooltip({ title: "" }).split("\n")[0], "/Users/me/lanternhall");
  assert.equal(tooltip({ folder: "" }).split("\n")[1], "feat/a-very-long-branch-name-that-the-card-cuts-in-the-middle");
  assert.equal(tooltip({ branch: null }).split("\n")[2], "Claude Code, Codex");
  assert.equal(tooltip({ agents: [] }).split("\n")[3], "Context 82% - 164k of 200k tokens");
  assert.equal(tooltip({ context: null }).split("\n").at(-1), "Claude Code, Codex");
  for (const gone of ["title", "folder", "branch", "agents", "context"]) assert.equal(tooltip({ [gone]: undefined }).split("\n").length, 4, gone);
  assert.equal(cardTooltip({ title: "notes", folder: "/Users/me/notes" }), "notes\n/Users/me/notes");
  assert.equal(cardTooltip({}), "");
});

test("cardTooltip names each agent program once, in the agents' order", () => {
  const agents = [agent("a", { program: codex }), agent("b"), agent("c", { program: codex }), agent("d")];
  assert.equal(cardTooltip({ agents }), "Codex, Claude Code");
});

test("cardTooltip leaves out an agent whose program has no name to say", () => {
  assert.equal(cardTooltip({ agents: [agent("a", { program: undefined }), agent("b", { program: { key: "agent", name: " \n" } }), agent("c")] }), "Claude Code");
});

test("cardTooltip keeps each part on its own line: a line break inside one cannot add a line", () => {
  assert.equal(
    cardTooltip({ title: "no\ntes", folder: "/tmp/a\nb", branch: "main\nContext 3%", agents: [agent("a", { program: { key: "x", name: "Co\ndex" } })], context: "Context 3%\nmore" }),
    "no tes\n/tmp/a b\nmain Context 3%\nCo dex\nContext 3% more",
  );
});

test("cardTooltip keeps every line to 200 characters, whatever each part holds", () => {
  const long = "x".repeat(300);
  const many = Array.from({ length: 60 }, (_, i) => agent("a", { program: { key: `p${i}`, name: `Program ${i}` } }));
  const lines = cardTooltip({ title: long, folder: `/Users/me/${long}`, branch: long, agents: many, context: long }).split("\n");
  assert.equal(lines.length, 5);
  for (const line of lines) assert.equal([...line].length, 200, line);
});

test("cardTooltip flattens its title too, and keeps the end of a folder too long to show whole", () => {
  assert.equal(cardTooltip({ title: odd, branch: null, folder: "" }), "a b");
  const long = `/Users/me/${"deep/".repeat(60)}leaf`;
  const shown = cardTooltip({ title: "", branch: null, folder: long });
  assert.equal([...shown].length, 200);
  assert.ok(shown.startsWith("…") && shown.endsWith("deep/leaf"), shown);
});

// `herdr-app status` as the app prints it, cut to what is read.
const status = (overlays) => ran(JSON.stringify({ layout: "Ranch", overlays, errors: [] }));

test("overlayShown: the app shows the mod's overlay when its status lists it", () => {
  assert.equal(overlayShown(status(["menu"]), "menu"), true);
  assert.equal(overlayShown(status(["toast", "menu"]), "menu"), true);
});

test("overlayShown: an overlay of another mod, or none, is not the mod's", () => {
  assert.equal(overlayShown(status([]), "menu"), false);
  assert.equal(overlayShown(status(["new-menu", "prompt"]), "menu"), false);
});

test("overlayShown: a status that failed, could not run or cannot be read shows nothing", () => {
  assert.equal(overlayShown(failed("herdr-app: no running window\n", 1), "menu"), false);
  assert.equal(overlayShown({ code: 1, stdout: JSON.stringify({ overlays: ["menu"] }), stderr: "" }, "menu"), false);
  assert.equal(overlayShown(null, "menu"), false);
  assert.equal(overlayShown(ran("not json"), "menu"), false);
  assert.equal(overlayShown(ran("{}"), "menu"), false);
  assert.equal(overlayShown(ran(JSON.stringify({ overlays: "menu" })), "menu"), false);
  assert.equal(overlayShown(ran("null"), "menu"), false);
});

// The cards ask the app whether the space menu is still open (main.js `menuGone`), at AT.
const AT = 1_000_000;
const ask = (extra = {}) => menuAskDue({ heard: true, asking: false, askedAt: AT - MENU_GAP, now: AT, ...extra });

test("menuAskDue: the cards ask once a card has heard the pointer, with no ask out and a quarter of a second since the last began", () => {
  assert.equal(MENU_GAP, 250);
  assert.equal(ask(), true);
  assert.equal(ask({ askedAt: AT - 10 * MENU_GAP }), true);
});

test("menuAskDue: the first ask is not held back by a last one", () => {
  assert.equal(ask({ askedAt: -Infinity }), true);
});

test("menuAskDue: no ask while one is out, however long it has been", () => {
  assert.equal(ask({ asking: true }), false);
  assert.equal(ask({ asking: true, askedAt: AT - 100 * MENU_GAP }), false);
});

test("menuAskDue: no ask within a quarter of a second of the last, however many moves come", () => {
  assert.equal(ask({ askedAt: AT - MENU_GAP + 1 }), false);
  assert.equal(ask({ askedAt: AT }), false);
});

test("menuAskDue: no ask while no card has heard the pointer since the last began, and one once a card has", () => {
  assert.equal(ask({ heard: false }), false);
  assert.equal(ask({ heard: false, askedAt: AT - 100 * MENU_GAP }), false);
  assert.equal(ask({ heard: true, askedAt: AT - 100 * MENU_GAP }), true);
});

// A move in the window, at a point counted from the card's own corner, as gpui reports it to a
// card that hears every move (main.js `card`).
const CARD_BOX = { width: 200, height: 44 };
const givesUp = (at, extra = {}) => givesUpPointer({ card: "a", hovered: "a", at, size: CARD_BOX, ...extra });

test("givesUpPointer: the card that has the pointer gives it up at a move outside its box", () => {
  for (const at of [{ x: -1, y: 20 }, { x: 200, y: 20 }, { x: 100, y: -1 }, { x: 100, y: 44 }, { x: -50, y: -50 }, { x: 900, y: 900 }]) {
    assert.equal(givesUp(at), true, JSON.stringify(at));
  }
});

test("givesUpPointer: a move inside the box keeps the pointer, up to each edge", () => {
  for (const at of [{ x: 100, y: 20 }, { x: 0, y: 20 }, { x: 199.5, y: 20 }, { x: 100, y: 0 }, { x: 100, y: 43.5 }, { x: 0, y: 0 }, { x: 199.9, y: 43.9 }]) {
    assert.equal(givesUp(at), false, JSON.stringify(at));
  }
});

test("givesUpPointer: an edge of the box is where it starts: just past it is outside", () => {
  assert.equal(givesUp({ x: -0.1, y: 20 }), true);
  assert.equal(givesUp({ x: 200.1, y: 20 }), true);
  assert.equal(givesUp({ x: 100, y: -0.1 }), true);
  assert.equal(givesUp({ x: 100, y: 44.1 }), true);
});

test("givesUpPointer: a card gives up nothing once the pointer is another card's, or nobody's", () => {
  for (const hovered of ["b", null]) {
    assert.equal(givesUp({ x: -1, y: 20 }, { hovered }), false, String(hovered));
    assert.equal(givesUp({ x: 100, y: 20 }, { hovered }), false, String(hovered));
  }
});

// The list's offset when a card last heard the pointer, and now: a scroll to the shown card, or by
// the wheel, moves the cards under a pointer that rests, and no card is told of it.
test("scrolledUnder: the card that has the pointer gives it up once the list scrolled since its last move, either way", () => {
  assert.equal(scrolledUnder({ hovered: "a", offset: 132, atMove: 0 }), true);
  assert.equal(scrolledUnder({ hovered: "a", offset: 0, atMove: 132 }), true);
  assert.equal(scrolledUnder({ hovered: "a", offset: 132.5, atMove: 132 }), true);
});

test("scrolledUnder: nothing is given up while the list is where it was at the last move, or back there, or while nobody has the pointer", () => {
  assert.equal(scrolledUnder({ hovered: "a", offset: 132, atMove: 132 }), false);
  assert.equal(scrolledUnder({ hovered: "a", offset: 0, atMove: 0 }), false);
  assert.equal(scrolledUnder({ hovered: null, offset: 132, atMove: 0 }), false);
});

// A chevron's box as GPUI gives it at the press, in window points, and releases anywhere in the
// window: the press ends at the first of them, which clicks the control only inside that box.
const CHEVRON = { x: 16, y: 126, width: 14, height: 16 };

test("releaseClicks: a release in the box the pressed control had at its press clicks it, its top left edges included", () => {
  for (const at of [{ x: 22, y: 134 }, { x: 16, y: 126 }, { x: 29.5, y: 141.5 }]) {
    assert.equal(releaseClicks({ pressed: { box: CHEVRON }, at }), true, `the release at ${JSON.stringify(at)} did not click`);
  }
});

test("releaseClicks: a release outside that box, on its right or bottom edge, or with no control pressed clicks nothing", () => {
  for (const at of [{ x: 15.5, y: 134 }, { x: 22, y: 125.5 }, { x: 30, y: 134 }, { x: 22, y: 142 }, { x: 100, y: 62 }]) {
    assert.equal(releaseClicks({ pressed: { box: CHEVRON }, at }), false, `the release at ${JSON.stringify(at)} clicked`);
  }
  assert.equal(releaseClicks({ pressed: null, at: { x: 22, y: 134 } }), false);
});

test("age is just now under a minute", () => {
  assert.equal(age(0), "just now");
  assert.equal(age(MINUTE - 1), "just now");
});

test("age counts minutes up to the hour", () => {
  assert.equal(age(MINUTE), "1m");
  assert.equal(age(5 * MINUTE), "5m");
  assert.equal(age(HOUR - 1), "59m");
});

test("age counts hours up to the day", () => {
  assert.equal(age(HOUR), "1h");
  assert.equal(age(2 * HOUR), "2h");
  assert.equal(age(DAY - 1), "23h");
});

test("age counts days from then on", () => {
  assert.equal(age(DAY), "1d");
  assert.equal(age(3 * DAY), "3d");
  assert.equal(age(45 * DAY), "45d");
});

test("age counts whole days: a day and a half is still one", () => {
  assert.equal(age(36 * HOUR), "1d");
  assert.equal(age(2 * DAY - 1), "1d");
});

test("age of a change stamped after now (a clock step) is just now", () => {
  assert.equal(age(-5 * MINUTE), "just now");
});

test("elapsed uses the same units, and under a minute says so without counting seconds", () => {
  assert.equal(elapsed(0), "<1m");
  assert.equal(elapsed(MINUTE - 1), "<1m");
  assert.equal(elapsed(3 * MINUTE), "3m");
  assert.equal(elapsed(2 * HOUR), "2h");
  assert.equal(elapsed(3 * DAY), "3d");
});

test("elapsed since a start stamped after now (a clock step) is under a minute", () => {
  assert.equal(elapsed(-5 * MINUTE), "<1m");
});

const NOW = 10 * DAY;
const tab = (extra = {}) => ({ name: "1", named: false, active: true, changed_at: null, working_since: null, ...extra });

test("cardState: blocked needs no time", () => {
  const s = space({ status: "blocked", tabs: [tab({ changed_at: NOW - HOUR, working_since: NOW - HOUR })] });
  assert.deepEqual(cardState({ space: s, now: NOW }), { status: "blocked", text: null });
});

test("cardState: done needs no time", () => {
  const s = space({ status: "done", tabs: [tab({ changed_at: NOW - HOUR })] });
  assert.deepEqual(cardState({ space: s, now: NOW }), { status: "done", text: null });
});

test("cardState: working shows how long, from the tab that has worked longest", () => {
  const tabs = [tab(), tab({ working_since: NOW - 3 * MINUTE }), tab({ working_since: NOW - 2 * HOUR })];
  assert.deepEqual(cardState({ space: space({ status: "working", tabs }), now: NOW }), { status: "working", text: "2h" });
});

test("cardState: working for under a minute says so, where an idle card would say just now", () => {
  const tabs = [tab({ working_since: NOW - 30_000 })];
  assert.deepEqual(cardState({ space: space({ status: "working", tabs }), now: NOW }), { status: "working", text: "<1m" });
});

test("cardState: working without a start time shows no time", () => {
  assert.deepEqual(cardState({ space: space({ status: "working", tabs: [tab()] }), now: NOW }), { status: "working", text: null });
});

test("cardState: idle shows the age of the most recent change in any tab", () => {
  const tabs = [tab({ changed_at: NOW - 3 * DAY }), tab({ changed_at: NOW - 5 * MINUTE }), tab()];
  assert.deepEqual(cardState({ space: space({ status: "idle", tabs }), now: NOW }), { status: "idle", text: "5m" });
});

test("cardState: a space with no agent is idle", () => {
  const s = space({ status: null, tabs: [tab({ changed_at: NOW - 30_000 })] });
  assert.deepEqual(cardState({ space: s, now: NOW }), { status: "idle", text: "just now" });
});

test("cardState: idle with nothing changed since the app started shows no age", () => {
  assert.deepEqual(cardState({ space: space({ status: "idle", tabs: [tab()] }), now: NOW }), { status: "idle", text: null });
  assert.deepEqual(cardState({ space: space({ status: null, tabs: undefined }), now: NOW }), { status: "idle", text: null });
});

test("cardState: a status it does not know shows no time", () => {
  const s = space({ status: "unknown", tabs: [tab({ changed_at: NOW - HOUR, working_since: NOW - HOUR })] });
  assert.deepEqual(cardState({ space: s, now: NOW }), { status: "unknown", text: null });
});

const reading = (percent) => ({ percent, tokens: percent * 2000, window: 200_000 });

test("highestContext is the fullest reading among the space's agents", () => {
  const readings = new Map([["t1", reading(42)], ["t4", reading(88)], ["t6", reading(61)], ["t9", reading(97)]]);
  const agents = [agent("a", { address: "t1" }), agent("b", { address: "t4" }), agent("c", { address: "t6" })];
  assert.deepEqual(highestContext(agents, readings), reading(88));
});

test("highestContext skips agents that have no reading", () => {
  const readings = new Map([["t4", reading(12)]]);
  assert.deepEqual(highestContext([agent("a", { address: "t1" }), agent("b", { address: "t4" })], readings), reading(12));
});

test("highestContext is null when no agent of the space has a reading", () => {
  assert.equal(highestContext([agent("a", { address: "t1" })], new Map([["t9", reading(97)]])), null);
  assert.equal(highestContext([], new Map([["t9", reading(97)]])), null);
});

test("highestContext counts a reading of 0", () => {
  assert.deepEqual(highestContext([agent("a", { address: "t1" })], new Map([["t1", reading(0)]])), reading(0));
});

test("highestContext of two equally full readings is the first agent's", () => {
  const first = { percent: 40, tokens: 80_000, window: 200_000 }, second = { percent: 40, tokens: 400_000, window: 1_000_000 };
  const agents = [agent("a", { address: "t1" }), agent("b", { address: "t2" })];
  assert.deepEqual(highestContext(agents, new Map([["t1", first], ["t2", second]])), first);
});

// Rows as main.js hands them over, in the real space order.
const inRepo = (id, repo, { linked = false, machine = null } = {}) => ({ w: { id, machine }, g: { repo: JSON.stringify([machine, repo]), linked }, outside: false, pending: false });
const outsideRepo = (id, machine = null) => ({ w: { id, machine }, g: null, outside: true, pending: false });
// Not looked at yet, and looked at without an answer from git.
const pending = (id, machine = null) => ({ w: { id, machine }, g: null, outside: false, pending: true });
const unanswered = (id, machine = null) => ({ w: { id, machine }, g: null, outside: false, pending: false });
const ids = (rows) => rows.map((r) => r.w.id);
// What Herdr does with the planned moves: each takes its space to a 1-based place.
const moved = (order, moves) => moves.reduce((now, { id, index }) => {
  const rest = now.filter((other) => other !== id);
  return [...rest.slice(0, index - 1), id, ...rest.slice(index - 1)];
}, order);

const info = { repo: JSON.stringify([null, "/a/.git"]), linked: false };

test("afterLook: git's answer replaces what the place knew", () => {
  assert.equal(afterLook(undefined, null), null);
  assert.equal(afterLook(undefined, info), info);
  assert.equal(afterLook(null, info), info);
  assert.equal(afterLook(info, null), null);
  assert.equal(afterLook(false, null), null);
});

test("afterLook: a look that could not ask leaves what git said before", () => {
  assert.equal(afterLook(null, undefined), null);
  assert.equal(afterLook(info, undefined), info);
});

test("afterLook: a place git has never answered for is looked at, and still unknown", () => {
  assert.equal(afterLook(undefined, undefined), false);
  assert.equal(afterLook(false, undefined), false);
});

test("standing: a space with no folder is outside any repo, whatever git knows", () => {
  assert.deepEqual(standing({ folder: "", git: undefined }), { outside: true, pending: false });
});

test("standing: a place is pending until its first look ends", () => {
  assert.deepEqual(standing({ folder: "/a", git: undefined }), { outside: false, pending: true });
});

test("standing: a place is outside a repo on git's own no", () => {
  assert.deepEqual(standing({ folder: "/a", git: null }), { outside: true, pending: false });
});

test("standing: a place git never answered for is neither outside nor pending", () => {
  assert.deepEqual(standing({ folder: "/a", git: false }), { outside: false, pending: false });
});

test("standing: a place in a repo is neither", () => {
  assert.deepEqual(standing({ folder: "/a", git: info }), { outside: false, pending: false });
});

// The real order after the sidebar has looked at every place: `known` is each space's
// place as git last answered, in the real order.
const settle = (known) => {
  const rows = Object.entries(known).map(([id, git]) => ({ w: { id, machine: null }, g: git || null, ...standing({ folder: `/${id}`, git }) }));
  return moved(ids(rows), plannedMoves(ids(rows), ids(visualOrder(rows))));
};

test("a space outside a repo stays where it is when a later look at its place fails", () => {
  const known = { a: info, home: null, tmp: null, notes: null };
  assert.deepEqual(settle(known), ["a", "home", "tmp", "notes"]);
  known.tmp = afterLook(known.tmp, undefined);
  assert.deepEqual(settle(known), ["a", "home", "tmp", "notes"]);
  known.tmp = afterLook(known.tmp, null);
  assert.deepEqual(settle(known), ["a", "home", "tmp", "notes"]);
});

test("a space git never answered for stays among the repos, and joins the spaces outside one on git's own no", () => {
  const known = { gone: afterLook(undefined, undefined), a: info, home: null };
  assert.deepEqual(settle(known), ["gone", "a", "home"]);
  known.gone = afterLook(known.gone, null);
  assert.deepEqual(settle(known), ["a", "gone", "home"]);
});

const ran = (stdout, extra = {}) => ({ code: 0, stdout, stderr: "", ...extra });
const failed = (stderr, code = 128) => ({ code, stdout: "", stderr });

test("checkout: the place's top folder and its repo's own folder", () => {
  assert.deepEqual(checkout(ran("/a\n"), ran("/a/.git\n")), { top: "/a", repo: "/a/.git" });
});

test("checkout keeps a line break that is part of a folder's name", () => {
  assert.deepEqual(checkout(ran("/a\nb\n"), ran("/a\nb/.git\n")), { top: "/a\nb", repo: "/a\nb/.git" });
});

test("checkout keeps a line break a folder's name ends with", () => {
  assert.deepEqual(checkout(ran("/a\n\n"), ran("/a\n/.git\n")), { top: "/a\n", repo: "/a\n/.git" });
});

test("checkout is null on git's own word that the place is in no repo", () => {
  const no = failed("fatal: not a git repository (or any of the parent directories): .git\n");
  assert.equal(checkout(no, no), null);
  assert.equal(checkout(ran("/a\n"), no), null);
  assert.equal(checkout(failed("fatal: Not a git repository\n"), no), null);
});

test("checkout is undefined when git failed for any other reason: asked again, not believed", () => {
  const no = failed("fatal: not a git repository (or any of the parent directories): .git\n");
  for (const stderr of [
    "fatal: this operation must be run in a work tree\n",
    "fatal: invalid gitfile format: /tmp/x/.git\n",
    "fatal: cannot use bare repository '/tmp/x' (safe.bareRepository is 'explicit')\n",
    "fatal: detected dubious ownership in repository at '/tmp/x'\n",
    "",
  ]) {
    assert.equal(checkout(failed(stderr), ran("/a/.git\n")), undefined, stderr);
    assert.equal(checkout(ran("/a\n"), failed(stderr)), undefined, stderr);
  }
  // The first read that failed speaks: a later "no" does not turn it into one.
  assert.equal(checkout(failed("fatal: this operation must be run in a work tree\n"), no), undefined);
});

const refs = (extra = {}) => ({ machine: null, top: "/code/lanternhall", repo: "/code/lanternhall/.git", branch: ran("refs/heads/feat/cards\n"), counts: ran("2\t3\n"), list: ran("worktree /code/lanternhall\nHEAD 1aad112\nbranch refs/heads/feat/cards\n\n"), dirty: false, ...extra });

test("gitInfo: the repo's name, the branch and how far it is from its upstream", () => {
  assert.deepEqual(gitInfo(refs()), { name: "lanternhall", branch: "feat/cards", ahead: 2, behind: 3, dirty: false, repo: JSON.stringify([null, "/code/lanternhall/.git"]), linked: false, top: "/code/lanternhall", checkouts: ["/code/lanternhall"] });
});

test("gitInfo names a bare repo after its folder, without the .git", () => {
  assert.equal(gitInfo(refs({ top: "/code/worktrees/cards", repo: "/code/lanternhall.git" })).name, "lanternhall");
});

test("gitInfo names a repo kept as a hidden .bare folder after the project folder holding it", () => {
  assert.equal(gitInfo(refs({ top: "/x/proj/main", repo: "/x/proj/.bare" })).name, "proj");
});

test("gitInfo names a bare repo whose folder only ends in .bare after that folder", () => {
  assert.equal(gitInfo(refs({ top: "/code/worktrees/cards", repo: "/code/lanternhall.bare" })).name, "lanternhall.bare");
});

test("gitInfo: a detached head has no branch", () => {
  assert.equal(gitInfo(refs({ branch: failed("", 1) })).branch, null);
});

test("gitInfo: a branch with no upstream is neither ahead nor behind", () => {
  const g = gitInfo(refs({ counts: failed("fatal: no upstream configured for branch 'feat/cards'\n") }));
  assert.deepEqual([g.ahead, g.behind], [0, 0]);
});

test("gitInfo: a worktree is linked, its main checkout is not", () => {
  assert.equal(gitInfo(refs({ top: "/code/worktrees/cards" })).linked, true);
  assert.equal(gitInfo(refs()).linked, false);
});

test("gitInfo: the same repo path on another machine is another repo", () => {
  assert.notEqual(gitInfo(refs({ machine: "vps" })).repo, gitInfo(refs()).repo);
  assert.equal(gitInfo(refs({ machine: "vps" })).repo, JSON.stringify(["vps", "/code/lanternhall/.git"]));
});

test("gitInfo carries the dirty mark it is given", () => {
  assert.equal(gitInfo(refs({ dirty: true })).dirty, true);
});

test("gitInfo draws the repo's name and the branch as one plain line each", () => {
  assert.equal(gitInfo(refs({ branch: ran("refs/heads/feat/cards\nContext 3%\n") })).branch, "feat/cards Context 3%");
  assert.equal(gitInfo(refs({ repo: `/code/${odd}/.git` })).name, "a b");
});

test("gitInfo cuts a branch too long to draw after its refs/heads/ is gone", () => {
  assert.equal(gitInfo(refs({ branch: ran(`refs/heads/${"b".repeat(300)}\n`) })).branch, "b".repeat(200));
});

const none = { branch: null, ahead: 0, behind: 0, dirty: false };

test("line 2 of a repo card in its own checkout: the repo, its branch, and how the checkout stands", () => {
  assert.deepEqual(
    cardLineTwo({ space: space(), git: gitInfo(refs({ dirty: true })), nested: false, folder: "/code/lanternhall" }),
    { directory: "lanternhall", branch: "feat/cards", ahead: 2, behind: 3, dirty: true },
  );
});

test("line 2 of a worktree space whose repo's own checkout is not open: the repo too", () => {
  const git = gitInfo(refs({ top: "/code/worktrees/lanternhall/cards" }));
  assert.equal(git.linked, true);
  assert.equal(cardLineTwo({ space: space(), git, nested: false, folder: "/code/worktrees/lanternhall/cards" }).directory, "lanternhall");
});

test("line 2 of a nested card: the branch and how the checkout stands, with no directory", () => {
  assert.deepEqual(
    cardLineTwo({ space: space(), git: gitInfo(refs({ top: "/code/worktrees/lanternhall/cards" })), nested: true, folder: "/code/worktrees/lanternhall/cards" }),
    { directory: null, branch: "feat/cards", ahead: 2, behind: 3, dirty: false },
  );
});

test("line 2 of a repo card names the repo, whatever the space is called", () => {
  const named = space({ name: "Billing rewrite", named: true });
  assert.equal(cardLineTwo({ space: named, git: gitInfo(refs()), nested: false, folder: "/code/lanternhall/docs" }).directory, "lanternhall");
});

test("line 2 reads a hidden bare repo as the project holding it", () => {
  const git = gitInfo(refs({ top: "/x/proj/main", repo: "/x/proj/.bare" }));
  assert.equal(cardLineTwo({ space: space(), git, nested: false, folder: "/x/proj/main" }).directory, "proj");
});

test("line 2 shows main and master like any branch", () => {
  for (const branch of ["main", "master"]) {
    const git = gitInfo(refs({ branch: ran(`refs/heads/${branch}\n`) }));
    assert.equal(cardLineTwo({ space: space(), git, nested: false, folder: "/code/lanternhall" }).branch, branch);
    assert.equal(cardLineTwo({ space: space(), git, nested: true, folder: "/code/lanternhall" }).branch, branch);
  }
});

test("line 2 reads a detached head as detached", () => {
  const git = gitInfo(refs({ branch: failed("", 1) }));
  assert.equal(cardLineTwo({ space: space(), git, nested: false, folder: "/code/lanternhall" }).branch, "detached");
  assert.equal(cardLineTwo({ space: space(), git, nested: true, folder: "/code/lanternhall" }).branch, "detached");
});

test("line 2 of a space outside any repo: its folder only, by Herdr's own name for it", () => {
  assert.deepEqual(cardLineTwo({ space: space({ name: "~" }), git: null, nested: false, folder: "/Users/me" }), { directory: "~", ...none });
  assert.deepEqual(cardLineTwo({ space: space({ name: "notes" }), git: null, nested: false, folder: "/Users/me/notes" }), { directory: "notes", ...none });
});

test("line 2 outside a repo is the folder once the space has a typed name, which is the title", () => {
  const named = space({ name: "Scratch pad", named: true });
  assert.equal(cardLineTwo({ space: named, git: null, nested: false, folder: "/Users/me/notes" }).directory, "notes");
  assert.equal(cardLineTwo({ space: named, git: null, nested: false, folder: "" }).directory, "Scratch pad");
});

test("line 2 outside a repo reads a typed name's home folder as Herdr names it", () => {
  const named = space({ name: "Scratch pad", named: true });
  for (const folder of ["/Users/me", "/Users/me/"]) {
    assert.equal(cardLineTwo({ space: named, git: null, nested: false, folder, home: "/Users/me" }).directory, "~");
  }
  assert.equal(cardLineTwo({ space: named, git: null, nested: false, folder: "/Users/me/me", home: "/Users/me" }).directory, "me");
  assert.equal(cardLineTwo({ space: named, git: null, nested: false, folder: "/Users/other", home: "/Users/me" }).directory, "other");
});

// `home` is this computer's: a space on another machine has its folder there, not here.
test("line 2 outside a repo reads ~ only for a folder on this computer: a space on another machine at that path is its folder", () => {
  const here = space({ name: "Scratch pad", named: true, machine: null });
  const there = space({ name: "Scratch pad", named: true, machine: "vps" });
  assert.equal(cardLineTwo({ space: here, git: null, nested: false, folder: "/Users/me", home: "/Users/me" }).directory, "~");
  assert.equal(cardLineTwo({ space: there, git: null, nested: false, folder: "/Users/me", home: "/Users/me" }).directory, "me");
  assert.equal(cardLineTwo({ space: there, git: null, nested: false, folder: "/Users/me/", home: "/Users/me" }).directory, "me");
});

test("line 2 of a place git has not answered for: its folder only, until git answers", () => {
  // Not looked at yet, and looked at with no answer (model.js `afterLook`).
  for (const git of [undefined, false]) {
    assert.deepEqual(cardLineTwo({ space: space({ name: "lanternhall" }), git, nested: false, folder: "/code/lanternhall" }), { directory: "lanternhall", ...none });
  }
});

test("line 2's directory is one line of plain text", () => {
  assert.equal(cardLineTwo({ space: space(), git: gitInfo(refs({ repo: `/code/${odd}/.git` })), nested: false, folder: "/code/x" }).directory, "a b");
  assert.equal(cardLineTwo({ space: space({ name: odd }), git: null, nested: false, folder: "/Users/me/x" }).directory, "a b");
});

test("gitInfo keeps the place's own checkout and every checkout of its repo", () => {
  const g = gitInfo(refs({ top: "/code/worktrees/cards", list: ran("worktree /code/lanternhall\nHEAD 1aad112\nbranch refs/heads/main\n\nworktree /code/worktrees/cards\nHEAD 1aad112\nbranch refs/heads/feat/cards\n\n") }));
  assert.equal(g.top, "/code/worktrees/cards");
  assert.deepEqual(g.checkouts, ["/code/lanternhall", "/code/worktrees/cards"]);
});

test("gitInfo: a checkout list that failed, or could not finish, leaves the rest as found", () => {
  for (const list of [failed("fatal: not a git repository\n"), null, undefined]) {
    assert.deepEqual(gitInfo(refs({ list })), { ...gitInfo(refs()), checkouts: null });
  }
});

test("gitInfo: a checkout list that could not finish leaves the checkouts the place knew", () => {
  const knew = ["/code/lanternhall", "/code/worktrees/cards"];
  const known = { ...gitInfo(refs()), checkouts: knew };
  for (const list of [failed("fatal: not a git repository\n"), null]) {
    assert.deepEqual(gitInfo(refs({ list, known })), { ...gitInfo(refs()), checkouts: knew });
  }
  assert.deepEqual(gitInfo(refs({ known })).checkouts, ["/code/lanternhall"]);
});

// The same folder can come to be in another repo: one made again, or one made inside it.
test("gitInfo: the checkouts a place knew of another repo are not this repo's", () => {
  const knew = ["/code/lanternhall", "/code/worktrees/cards"];
  const elsewhere = { ...gitInfo(refs({ repo: "/code/lanternhall/inner/.git" })), checkouts: knew };
  const away = { ...gitInfo(refs({ machine: "vps" })), checkouts: knew };
  for (const known of [elsewhere, away, null, false, undefined]) assert.equal(gitInfo(refs({ list: null, known })).checkouts, null);
});

// `git worktree list --porcelain`: one block per checkout, a blank line after each.
const block = (path, ...lines) => `worktree ${path}\n${lines.join("\n")}\n\n`;
const head = "HEAD 1aad1128274f52fa65513065c814991684bfe943";
// The checkouts of a repo whose own folder is `repo`, from a list that ran, none known before.
const listed = (list, repo = "/code/lanternhall/.git") => checkoutsAfter(null, ran(list), repo);

test("checkouts: the repo's own checkout and its worktrees, in git's order", () => {
  const list = block("/code/lanternhall", head, "branch refs/heads/main") + block("/code/worktrees/lanternhall/feat-cards", head, "branch refs/heads/feat/cards");
  assert.deepEqual(listed(list), ["/code/lanternhall", "/code/worktrees/lanternhall/feat-cards"]);
});

test("checkouts keeps the repo's own checkout first, whatever its worktrees are named", () => {
  const list = block("/code/lanternhall", head, "branch refs/heads/main") + block("/code/a/feat-cards", head, "branch refs/heads/feat/cards");
  assert.deepEqual(listed(list), ["/code/lanternhall", "/code/a/feat-cards"]);
});

test("checkouts reads a list that ends without its blank line", () => {
  const two = block("/code/lanternhall", head, "branch refs/heads/main") + block("/code/worktrees/cards", head, "branch refs/heads/feat/cards");
  for (const list of [two.trimEnd(), two.slice(0, -1)]) assert.deepEqual(listed(list), ["/code/lanternhall", "/code/worktrees/cards"]);
});

test("checkouts keeps a folder's spaces", () => {
  assert.deepEqual(listed(block("/code/my project", head, "branch refs/heads/main")), ["/code/my project"]);
});

test("checkouts: a bare repo is no checkout, its worktrees are", () => {
  const list = block("/code/lanternhall.git", "bare") + block("/code/worktrees/cards", head, "branch refs/heads/feat/cards");
  assert.deepEqual(listed(list, "/code/lanternhall.git"), ["/code/worktrees/cards"]);
  assert.deepEqual(listed(list, "/elsewhere/.git"), ["/code/worktrees/cards"]);
});

// git lists a repo's own checkout by cutting /.git off the repo's folder. A repo kept
// elsewhere (a submodule's, one made with --separate-git-dir) is listed as that folder.
test("checkouts: a submodule's repo folder is no checkout, its worktrees are", () => {
  const repo = "/code/super/.git/modules/libs/sub";
  assert.deepEqual(listed(block(repo, head, "branch refs/heads/main"), repo), []);
  assert.deepEqual(listed(block(repo, head, "branch refs/heads/main") + block("/code/worktrees/sub-fix", head, "branch refs/heads/fix"), repo), ["/code/worktrees/sub-fix"]);
});

test("checkouts: a repo folder kept apart from its checkout is no checkout", () => {
  assert.deepEqual(listed(block("/code/apart.git", head, "branch refs/heads/main"), "/code/apart.git"), []);
});

test("checkouts counts a worktree on a detached head", () => {
  const list = block("/code/lanternhall", head, "branch refs/heads/main") + block("/code/worktrees/bisect", head, "detached");
  assert.deepEqual(listed(list), ["/code/lanternhall", "/code/worktrees/bisect"]);
});

test("checkouts counts a locked worktree, with or without a reason", () => {
  const list = block("/code/lanternhall", head, "branch refs/heads/main") + block("/mnt/usb/a", head, "branch refs/heads/a", "locked") + block("/mnt/usb/b", head, "branch refs/heads/b", "locked on a removable drive");
  assert.deepEqual(listed(list), ["/code/lanternhall", "/mnt/usb/a", "/mnt/usb/b"]);
});

test("checkouts leaves out a worktree git would prune: its folder is gone", () => {
  const list = block("/code/lanternhall", head, "branch refs/heads/main") + block("/code/worktrees/gone", head, "branch refs/heads/gone", "prunable gitdir file points to non-existent location");
  assert.deepEqual(listed(list), ["/code/lanternhall"]);
});

test("checkouts leaves out a worktree git would prune, reason or not", () => {
  assert.deepEqual(listed(block("/code/lanternhall", head, "branch refs/heads/main") + block("/code/worktrees/gone", head, "detached", "prunable")), ["/code/lanternhall"]);
});

test("checkouts: a folder named like a mark is still a checkout", () => {
  const list = block("/code/bare", head, "branch refs/heads/main") + block("/code/prunable", head, "detached");
  assert.deepEqual(listed(list), ["/code/bare", "/code/prunable"]);
});

test("checkouts: a branch or a lock's reason that mentions a mark is still a checkout", () => {
  const list = block("/code/lanternhall", head, "branch refs/heads/bare") + block("/code/worktrees/a", head, "branch refs/heads/prunable") + block("/code/worktrees/b", head, "branch refs/heads/b", "locked bare prunable drive");
  assert.deepEqual(listed(list), ["/code/lanternhall", "/code/worktrees/a", "/code/worktrees/b"]);
});

test("checkouts of a list with nothing in it is empty", () => {
  assert.deepEqual(listed(""), []);
});

// Only a list that ran can say: any other leaves the checkouts as the place knew them.
test("checkouts stay unknown when the list failed, or could not finish: unknown, not none", () => {
  const repo = "/code/lanternhall/.git";
  assert.equal(checkoutsAfter(null, failed("fatal: not a git repository\n"), repo), null);
  assert.equal(checkoutsAfter(null, ran(block("/code/lanternhall", head), { code: 1 }), repo), null);
  assert.equal(checkoutsAfter(null, null, repo), null);
});

test("checkouts stay as they were known when the list failed, or could not finish", () => {
  const repo = "/code/lanternhall/.git", knew = ["/code/lanternhall", "/code/worktrees/cards"];
  assert.deepEqual(checkoutsAfter(knew, failed("fatal: not a git repository\n"), repo), knew);
  assert.deepEqual(checkoutsAfter(knew, ran(block("/code/lanternhall", head), { code: 1 }), repo), knew);
  assert.deepEqual(checkoutsAfter(knew, null, repo), knew);
});

test("checkouts are the list's once it ran, whatever was known", () => {
  const repo = "/code/lanternhall/.git", knew = ["/code/lanternhall", "/code/worktrees/cards"];
  assert.deepEqual(checkoutsAfter(knew, ran(block("/code/lanternhall", head, "branch refs/heads/main")), repo), ["/code/lanternhall"]);
  assert.deepEqual(checkoutsAfter(knew, ran(""), repo), []);
});

test("dirtyAfter: uncommitted changes are any line of a status that ran", () => {
  assert.equal(dirtyAfter(false, ran(" M main.js\n")), true);
  assert.equal(dirtyAfter(true, ran("")), false);
});

test("dirtyAfter: a status that failed, or could not finish, leaves the mark as it was", () => {
  for (const was of [true, false]) {
    assert.equal(dirtyAfter(was, failed("fatal: not a git repository\n")), was);
    assert.equal(dirtyAfter(was, ran(" M main.js\n", { code: 1 })), was);
    assert.equal(dirtyAfter(was, null), was);
  }
});

test("visualOrder of no spaces is empty", () => {
  assert.deepEqual(visualOrder([]), []);
});

test("visualOrder draws a space outside any repo after every repo group", () => {
  const rows = [outsideRepo("home"), inRepo("a", "/a/.git"), inRepo("b", "/b/.git")];
  assert.deepEqual(ids(visualOrder(rows)), ["a", "b", "home"]);
});

test("visualOrder keeps repo spaces, and spaces outside a repo, in their own real order", () => {
  const rows = [outsideRepo("tmp"), inRepo("b", "/b/.git"), outsideRepo("home"), inRepo("a", "/a/.git")];
  assert.deepEqual(ids(visualOrder(rows)), ["b", "a", "tmp", "home"]);
});

test("visualOrder puts worktree spaces under their main checkout's, before the spaces outside a repo", () => {
  const rows = [inRepo("wt1", "/a/.git", { linked: true }), outsideRepo("home"), inRepo("main", "/a/.git"), inRepo("wt2", "/a/.git", { linked: true })];
  assert.deepEqual(visualOrder(rows).map((r) => [r.w.id, r.nested]), [["main", false], ["wt1", true], ["wt2", true], ["home", false]]);
});

test("visualOrder lists a repo's worktrees once, under the first space in its main checkout", () => {
  const rows = [inRepo("main", "/a/.git"), inRepo("again", "/a/.git"), inRepo("wt", "/a/.git", { linked: true })];
  assert.deepEqual(visualOrder(rows).map((r) => [r.w.id, r.nested]), [["main", false], ["wt", true], ["again", false]]);
});

test("visualOrder leaves a worktree space among the repos when its main checkout is not open", () => {
  const rows = [outsideRepo("home"), inRepo("wt", "/a/.git", { linked: true }), inRepo("b", "/b/.git")];
  assert.deepEqual(visualOrder(rows).map((r) => [r.w.id, r.nested]), [["wt", false], ["b", false], ["home", false]]);
});

test("visualOrder keeps each machine's spaces together: outside a repo goes last on its own machine", () => {
  const rows = [outsideRepo("home"), inRepo("a", "/a/.git"), outsideRepo("vps-home", "vps"), inRepo("vps-a", "/a/.git", { machine: "vps" })];
  assert.deepEqual(ids(visualOrder(rows)), ["a", "home", "vps-a", "vps-home"]);
});

test("visualOrder moves nothing last on a machine while one of its spaces has not been looked at", () => {
  const rows = [outsideRepo("home"), inRepo("a", "/a/.git"), pending("new"), outsideRepo("vps-home", "vps"), inRepo("vps-a", "/a/.git", { machine: "vps" })];
  assert.deepEqual(ids(visualOrder(rows)), ["home", "a", "new", "vps-a", "vps-home"]);
});

test("visualOrder still nests worktrees while another space has not been looked at", () => {
  const rows = [inRepo("wt", "/a/.git", { linked: true }), pending("new"), inRepo("main", "/a/.git")];
  assert.deepEqual(ids(visualOrder(rows)), ["new", "main", "wt"]);
});

test("visualOrder keeps a space git could not answer for in place, and it holds nothing back", () => {
  const rows = [outsideRepo("home"), unanswered("gone"), inRepo("a", "/a/.git")];
  assert.deepEqual(ids(visualOrder(rows)), ["gone", "a", "home"]);
});

test("visualOrder hands each row back whole", () => {
  const row = { ...inRepo("a", "/a/.git"), folder: "/a", i: 0 };
  assert.deepEqual(visualOrder([row]), [{ ...row, nested: false }]);
});

test("visualOrder of its own result changes nothing", () => {
  const rows = [outsideRepo("tmp"), inRepo("wt", "/a/.git", { linked: true }), inRepo("b", "/b/.git"), outsideRepo("vps-home", "vps"), outsideRepo("home"), inRepo("main", "/a/.git"), inRepo("vps-a", "/a/.git", { machine: "vps" })];
  const once = visualOrder(rows);
  assert.deepEqual(visualOrder(once), once);
});

test("plannedMoves plans no space.move when the real order is already the visual one", () => {
  const rows = [inRepo("main", "/a/.git"), inRepo("wt", "/a/.git", { linked: true }), inRepo("b", "/b/.git"), outsideRepo("home"), inRepo("vps-a", "/a/.git", { machine: "vps" }), outsideRepo("vps-home", "vps")];
  assert.deepEqual(plannedMoves(ids(rows), ids(visualOrder(rows))), []);
});

test("plannedMoves gives each space its 1-based place, counting the moves before it as done", () => {
  assert.deepEqual(plannedMoves(["home", "a", "b"], ["a", "b", "home"]), [{ id: "a", index: 1 }, { id: "b", index: 2 }]);
  assert.deepEqual(plannedMoves(["a", "c", "b"], ["a", "b", "c"]), [{ id: "b", index: 2 }]);
});

test("plannedMoves counts places across every machine, as space.move does", () => {
  assert.deepEqual(plannedMoves(["a", "vps-home", "vps-a"], ["a", "vps-a", "vps-home"]), [{ id: "vps-a", index: 2 }]);
});

test("plannedMoves plans nothing for an id the real order does not have", () => {
  assert.deepEqual(plannedMoves(["a", "b"], ["b", "ghost", "a"]), [{ id: "b", index: 1 }]);
});

test("plannedMoves, once run, leave nothing to move", () => {
  const rows = [outsideRepo("tmp"), inRepo("wt", "/a/.git", { linked: true }), inRepo("b", "/b/.git"), outsideRepo("home"), inRepo("main", "/a/.git"), inRepo("vps-a", "/a/.git", { machine: "vps" })];
  const target = ids(visualOrder(rows));
  const after = moved(ids(rows), plannedMoves(ids(rows), target));
  assert.deepEqual(after, target);
  assert.deepEqual(plannedMoves(after, target), []);
});

test("groupKey: a repo's fold is kept by the space's machine, empty for this computer, and the repo's own git folder", () => {
  assert.equal(groupKey(gitInfo(refs())), JSON.stringify(["", "/code/lanternhall/.git"]));
  assert.equal(groupKey(gitInfo(refs({ machine: "vps" }))), JSON.stringify(["vps", "/code/lanternhall/.git"]));
});

test("groupKey: every checkout of a repo has the repo's key, and another repo has its own", () => {
  const own = groupKey(gitInfo(refs()));
  assert.equal(groupKey(gitInfo(refs({ top: "/code/worktrees/lanternhall/cards" }))), own);
  assert.notEqual(groupKey(gitInfo(refs({ top: "/code/ember", repo: "/code/ember/.git" }))), own);
});

// A repo with two worktree spaces open, a repo with none and a space outside any repo, in the
// order visualOrder draws them, and the key of the first repo's fold.
const withGroup = () => visualOrder([inRepo("main", "/a/.git"), inRepo("wt1", "/a/.git", { linked: true }), inRepo("b", "/b/.git"), inRepo("wt2", "/a/.git", { linked: true }), outsideRepo("home")]);
const A_REPO = JSON.stringify([null, "/a/.git"]);
const A_FOLD = JSON.stringify(["", "/a/.git"]);

test("drawnCards with no fold draws every card, and a repo's card with worktree cards under it heads their group", () => {
  const cards = drawnCards({ rows: withGroup(), folded: new Set() });
  assert.deepEqual(ids(cards), ["main", "wt1", "wt2", "b", "home"]);
  assert.deepEqual(cards.map((c) => c.group ?? null), [{ key: A_FOLD, size: 2, folded: false }, null, null, null, null]);
  assert.deepEqual(cards.map((c) => ids(c.hidden)), [[], [], [], [], []]);
});

test("drawnCards draws a folded group's parent alone, with as many under it as when expanded, hidden", () => {
  const cards = drawnCards({ rows: withGroup(), folded: new Set([A_FOLD]) });
  assert.deepEqual(ids(cards), ["main", "b", "home"]);
  assert.deepEqual(cards[0].group, { key: A_FOLD, size: 2, folded: true });
  assert.deepEqual(ids(cards[0].hidden), ["wt1", "wt2"]);
  assert.deepEqual(cards.slice(1).map((c) => [c.group ?? null, ids(c.hidden)]), [[null, []], [null, []]]);
});

// The parent's own git facts and +N are what its card draws on line 1 and 2, folded or not.
test("drawnCards hands every drawn row back whole, the folded parent's own and its hidden ones", () => {
  const rows = unopened(withGroup());
  for (const folded of [new Set(), new Set([A_FOLD])]) {
    const cards = drawnCards({ rows, folded });
    for (const card of cards) {
      const row = rows.find((r) => r.w.id === card.w.id);
      for (const [field, value] of Object.entries(row)) assert.deepEqual(card[field], value, `${card.w.id}.${field}`);
    }
  }
  assert.deepEqual(drawnCards({ rows, folded: new Set([A_FOLD]) })[0].hidden, rows.slice(1, 3));
});

test("drawnCards: the fold of a repo with no open space, or with no worktree card under it, changes nothing drawn", () => {
  const gone = JSON.stringify(["", "/gone/.git"]);
  const b = JSON.stringify(["", "/b/.git"]);
  assert.deepEqual(drawnCards({ rows: withGroup(), folded: new Set([gone, b]) }), drawnCards({ rows: withGroup(), folded: new Set() }));
});

test("drawnCards folds a repo on one machine, and not the same folder on another", () => {
  const rows = visualOrder([inRepo("main", "/a/.git"), inRepo("wt", "/a/.git", { linked: true }), inRepo("vps-main", "/a/.git", { machine: "vps" }), inRepo("vps-wt", "/a/.git", { linked: true, machine: "vps" })]);
  assert.deepEqual(ids(drawnCards({ rows, folded: new Set([A_FOLD]) })), ["main", "vps-main", "vps-wt"]);
  assert.deepEqual(ids(drawnCards({ rows, folded: new Set([JSON.stringify(["vps", "/a/.git"])]) })), ["main", "wt", "vps-main"]);
});

test("drawnCards in the rail draws every space, whatever is folded, and heads no group", () => {
  const cards = drawnCards({ rows: withGroup(), folded: new Set([A_FOLD]), rail: true });
  assert.deepEqual(ids(cards), ["main", "wt1", "wt2", "b", "home"]);
  assert.ok(cards.every((c) => !c.group && !c.hidden.length));
});

test("drawnCards of no spaces is empty", () => {
  assert.deepEqual(drawnCards({ rows: [], folded: new Set([A_FOLD]) }), []);
});

test("drawnCards lights the shown space's card, and a folded parent in the place of the space it hides", () => {
  const shown = (id) => withGroup().map((r) => ({ ...r, w: { ...r.w, active: r.w.id === id } }));
  const lit = (cards) => cards.filter((c) => c.lit).map((c) => c.w.id);
  assert.deepEqual(lit(drawnCards({ rows: shown("wt2"), folded: new Set() })), ["wt2"]);
  assert.deepEqual(lit(drawnCards({ rows: shown("wt2"), folded: new Set([A_FOLD]) })), ["main"]);
  assert.deepEqual(lit(drawnCards({ rows: shown("main"), folded: new Set([A_FOLD]) })), ["main"]);
  assert.deepEqual(lit(drawnCards({ rows: shown("b"), folded: new Set([A_FOLD]) })), ["b"]);
  assert.deepEqual(lit(drawnCards({ rows: shown("wt2"), folded: new Set([A_FOLD]), rail: true })), ["wt2"]);
  assert.deepEqual(lit(drawnCards({ rows: shown(null), folded: new Set([A_FOLD]) })), []);
});

// The spaces of one repo: its own checkout's and two worktrees', each with its status, tabs and
// agents, drawn with the repo folded (main.js `card`).
const member = (id, linked, { status = null, tabs = [], agents = [] } = {}) => ({ ...inRepo(id, "/a/.git", { linked }), w: { id, machine: null, status, tabs }, agents });
const foldedGroup = (...members) => drawnCards({ rows: visualOrder(members), folded: new Set([A_FOLD]) })[0];

test("mostUrgent: blocked, then done, then working, then idle, whatever order they come in", () => {
  const order = ["blocked", "done", "working", "idle"];
  for (const [i, more] of order.entries()) {
    for (const less of order.slice(i + 1)) {
      assert.equal(mostUrgent([more, less]), more, `${more} over ${less}`);
      assert.equal(mostUrgent([less, more]), more, `${more} over ${less}, after it`);
    }
  }
});

test("mostUrgent of spaces with no agent is idle", () => {
  assert.equal(mostUrgent([]), "idle");
  assert.equal(mostUrgent([null, null]), "idle");
  assert.equal(mostUrgent([null, "working"]), "working");
});

test("rolledUp: a folded parent shows its group's most urgent status, a hidden child's blocked among them", () => {
  const card = foldedGroup(
    member("main", false, { status: "idle", tabs: [tab({ changed_at: NOW - HOUR })] }),
    member("wt1", true, { status: "working", tabs: [tab({ working_since: NOW - HOUR })] }),
    member("wt2", true, { status: "blocked", tabs: [tab({ changed_at: NOW - MINUTE })] }),
  );
  assert.deepEqual(rolledUp({ card, readings: new Map(), now: NOW }).state, { status: "blocked", text: null });
});

test("rolledUp: working, the time since the earliest start among the group's working tabs", () => {
  const card = foldedGroup(
    member("main", false, { status: "working", tabs: [tab({ working_since: NOW - 3 * MINUTE })] }),
    member("wt1", true, { status: "idle", tabs: [tab({ changed_at: NOW - 3 * DAY })] }),
    member("wt2", true, { status: "working", tabs: [tab(), tab({ working_since: NOW - 2 * HOUR })] }),
  );
  assert.deepEqual(rolledUp({ card, readings: new Map(), now: NOW }).state, { status: "working", text: "2h" });
});

test("rolledUp: idle, the age of the latest change in the group", () => {
  const card = foldedGroup(
    member("main", false, { status: "idle", tabs: [tab({ changed_at: NOW - 3 * DAY })] }),
    member("wt1", true, { status: null, tabs: [tab({ changed_at: NOW - 5 * MINUTE })] }),
    member("wt2", true, { status: "idle", tabs: [tab({ changed_at: NOW - 2 * HOUR }), tab()] }),
  );
  assert.deepEqual(rolledUp({ card, readings: new Map(), now: NOW }).state, { status: "idle", text: "5m" });
});

test("rolledUp: the parent's own space counts as a hidden one does, whichever of the three has the most urgent status, the earliest start or the latest change", () => {
  const ids = ["main", "wt1", "wt2"];
  // The group with `decides` on the space `decider`, and the two `others` on the other two in order.
  const group = (decider, decides, others) => {
    const rest = [...others];
    return foldedGroup(...ids.map((id) => member(id, id !== "main", id === decider ? decides : rest.shift())));
  };
  for (const decider of ids) {
    const blocked = group(decider, { status: "blocked" }, [
      { status: "working", tabs: [tab({ working_since: NOW - HOUR })] },
      { status: "idle", tabs: [tab({ changed_at: NOW - MINUTE })] },
    ]);
    assert.deepEqual(rolledUp({ card: blocked, readings: new Map(), now: NOW }).state, { status: "blocked", text: null }, `blocked on ${decider}`);
    const working = group(decider, { status: "working", tabs: [tab({ working_since: NOW - 3 * HOUR })] }, [
      { status: "working", tabs: [tab({ working_since: NOW - 5 * MINUTE })] },
      { status: "working", tabs: [tab({ working_since: NOW - 20 * MINUTE })] },
    ]);
    assert.deepEqual(rolledUp({ card: working, readings: new Map(), now: NOW }).state, { status: "working", text: "3h" }, `the earliest start on ${decider}`);
    const idle = group(decider, { status: "idle", tabs: [tab({ changed_at: NOW - 2 * MINUTE })] }, [
      { status: "idle", tabs: [tab({ changed_at: NOW - 3 * DAY })] },
      { status: null, tabs: [tab({ changed_at: NOW - HOUR })] },
    ]);
    assert.deepEqual(rolledUp({ card: idle, readings: new Map(), now: NOW }).state, { status: "idle", text: "2m" }, `the latest change on ${decider}`);
  }
});

test("rolledUp: every tab of a space counts, not only its first, its last or its shown one", () => {
  // Three tabs, the deciding time on the middle one, which is not the shown one.
  const three = (field, decides, [first, last]) => [tab({ [field]: first }), tab({ active: false, [field]: decides }), tab({ active: false, [field]: last })];
  const cases = [
    ["working", three("working_since", NOW - 2 * HOUR, [NOW - 10 * MINUTE, NOW - 30 * MINUTE]), "2h"],
    ["idle", three("changed_at", NOW - 5 * MINUTE, [NOW - 3 * DAY, NOW - HOUR]), "5m"],
  ];
  for (const [status, tabs, text] of cases) {
    const lone = drawnCards({ rows: visualOrder([member("main", false, { status, tabs })]), folded: new Set() })[0];
    assert.deepEqual(rolledUp({ card: lone, readings: new Map(), now: NOW }).state, { status, text }, `${status}, a card that hides nothing`);
    const card = foldedGroup(member("main", false, { status }), member("wt1", true, { status, tabs }), member("wt2", true, { status }));
    assert.deepEqual(rolledUp({ card, readings: new Map(), now: NOW }).state, { status, text }, `${status}, a folded parent`);
  }
});

test("rolledUp: the fullest context reading among the group's agents, whoever has it, a space's second agent among them, which the tooltip's context line says", () => {
  const card = foldedGroup(
    member("main", false, { agents: [agent("a", { address: "t1" })] }),
    member("wt1", true, { agents: [agent("b", { address: "t4" }), agent("d", { address: "t7" })] }),
    member("wt2", true, { agents: [agent("c", { address: "t9" })] }),
  );
  for (const [fuller, ...others] of [["t1", "t4", "t7", "t9"], ["t4", "t7", "t9", "t1"], ["t7", "t9", "t1", "t4"], ["t9", "t1", "t4", "t7"]]) {
    const readings = new Map([[fuller, reading(95)], [others[0], reading(40)], [others[1], reading(12)], [others[2], reading(25)]]);
    const { reading: fullest } = rolledUp({ card, readings, now: NOW });
    assert.deepEqual(fullest, reading(95), `the fullest is ${fuller}'s`);
    const tooltip = cardTooltip({ title: "Main", folder: "/a", branch: "main", agents: card.agents, context: contextLine(fullest) });
    assert.equal(tooltip.split("\n").at(-1), "Context 95% - 190k of 200k tokens");
  }
});

test("rolledUp of a card that hides nothing is the card's own state and reading", () => {
  const readings = new Map([["t1", reading(40)], ["t9", reading(95)]]);
  const own = { status: "working", tabs: [tab({ working_since: NOW - 3 * MINUTE })], agents: [agent("a", { address: "t1" })] };
  const card = drawnCards({ rows: visualOrder([member("main", false, own), member("wt1", true, { status: "blocked", agents: [agent("c", { address: "t9" })] })]), folded: new Set() })[0];
  assert.deepEqual(rolledUp({ card, readings, now: NOW }), { state: cardState({ space: card.w, now: NOW }), reading: reading(40) });
});

test("a folded parent keeps its own git facts and +N, and a child going blocked leaves its group folded", () => {
  const rows = unopened(visualOrder([
    { ...member("main", false), g: { repo: A_REPO, linked: false, top: "/a", branch: "main", ahead: 1, behind: 0, dirty: false, checkouts: ["/a", "/wt/x", "/wt/y", "/wt/z"] } },
    { ...member("wt1", true, { status: "blocked" }), g: { repo: A_REPO, linked: true, top: "/wt/x", branch: "x", ahead: 0, behind: 4, dirty: true, checkouts: null } },
    { ...member("wt2", true), g: { repo: A_REPO, linked: true, top: "/wt/y", branch: "y", ahead: 0, behind: 0, dirty: false, checkouts: null } },
  ]));
  const [card, ...rest] = drawnCards({ rows, folded: new Set([A_FOLD]) });
  assert.deepEqual(rest, []);
  assert.deepEqual([card.g.branch, card.g.ahead, card.g.dirty, card.more], ["main", 1, false, 1]);
  assert.deepEqual(rolledUp({ card, readings: new Map(), now: NOW }).state.status, "blocked");
});

test("reveal: the shown space changing to one a folded group hides unfolds that group", () => {
  assert.deepEqual(reveal({ shown: "wt2", last: "b", rows: withGroup(), folded: new Set([A_FOLD]) }), { unfold: A_FOLD, last: "wt2" });
  assert.deepEqual(reveal({ shown: "wt1", last: "main", rows: withGroup(), folded: new Set([A_FOLD]) }), { unfold: A_FOLD, last: "wt1" });
});

test("reveal: a change to a space with a card of its own unfolds nothing", () => {
  assert.deepEqual(reveal({ shown: "wt2", last: "b", rows: withGroup(), folded: new Set() }), { unfold: null, last: "wt2" });
  for (const shown of ["main", "b", "home"]) {
    assert.deepEqual(reveal({ shown, last: "wt1", rows: withGroup(), folded: new Set([A_FOLD]) }), { unfold: null, last: shown });
  }
});

test("reveal: no change of the shown space unfolds nothing, so a group folded while one of its spaces is shown stays folded", () => {
  assert.deepEqual(reveal({ shown: "wt2", last: "wt2", rows: withGroup(), folded: new Set([A_FOLD]) }), { unfold: null, last: "wt2" });
});

test("reveal: the first shown space the cards see unfolds nothing, as after a reload or a restart", () => {
  assert.deepEqual(reveal({ shown: "wt2", last: undefined, rows: withGroup(), folded: new Set([A_FOLD]) }), { unfold: null, last: "wt2" });
});

test("reveal waits for the shown space's card: none drawn yet, or its git not answered, and decides once there is", () => {
  const folded = new Set([A_FOLD]);
  const waiting = withGroup().filter((r) => r.w.id !== "wt2");
  assert.deepEqual(reveal({ shown: "wt2", last: "b", rows: waiting, folded }), { unfold: null, last: "b" });
  assert.deepEqual(reveal({ shown: "new", last: "b", rows: [...withGroup(), pending("new")], folded }), { unfold: null, last: "b" });
  assert.deepEqual(reveal({ shown: "wt2", last: "b", rows: withGroup(), folded }), { unfold: A_FOLD, last: "wt2" });
});

test("reveal: with no space shown nothing is unfolded, and the last one shown is kept", () => {
  assert.deepEqual(reveal({ shown: undefined, last: "b", rows: withGroup(), folded: new Set([A_FOLD]) }), { unfold: null, last: "b" });
});

test("reveal: the same folder on another machine is another group, unfolded by its own spaces alone", () => {
  const rows = visualOrder([inRepo("main", "/a/.git"), inRepo("wt1", "/a/.git", { linked: true }), inRepo("vps-a", "/a/.git", { machine: "vps" }), inRepo("vps-wt", "/a/.git", { linked: true, machine: "vps" })]);
  const VPS_FOLD = JSON.stringify(["vps", "/a/.git"]);
  assert.deepEqual(reveal({ shown: "vps-wt", last: "main", rows, folded: new Set([VPS_FOLD]) }), { unfold: VPS_FOLD, last: "vps-wt" });
  assert.deepEqual(reveal({ shown: "vps-wt", last: "main", rows, folded: new Set([A_FOLD]) }), { unfold: null, last: "vps-wt" });
  assert.deepEqual(reveal({ shown: "wt1", last: "vps-a", rows, folded: new Set([VPS_FOLD]) }), { unfold: null, last: "wt1" });
});

// A worktree space whose repo's own checkout is not open has a card of its own, among the
// repos, and its repo's fold is kept though no card heads the group.
test("reveal: a worktree space with no repo card over it unfolds nothing, though its repo's fold is kept", () => {
  const rows = visualOrder([inRepo("b", "/b/.git"), inRepo("wt", "/a/.git", { linked: true })]);
  assert.deepEqual(rows.map((r) => [r.w.id, r.nested]), [["b", false], ["wt", false]]);
  assert.deepEqual(reveal({ shown: "wt", last: "b", rows, folded: new Set([A_FOLD]) }), { unfold: null, last: "wt" });
});

// What a drawing decides (main.js `render`), and what a click on a chevron decides when the
// drawing for a change of the shown space has not come yet (main.js `chevron`): `hand` is the
// group's key and whether the click folds it.
const shownIn = (rows, id) => rows.map((r) => ({ ...r, w: { ...r.w, active: r.w.id === id } }));
const litIds = (cards) => cards.filter((c) => c.lit).map((c) => c.w.id);

test("foldsAfter of a drawing is the reveal's decision, with the folds it leaves, the same set when it unfolds nothing", () => {
  const folded = new Set([A_FOLD]);
  const none = foldsAfter({ shown: "b", last: "wt1", rows: withGroup(), folded });
  assert.deepEqual([none.unfold, none.last], [null, "b"]);
  assert.equal(none.folded, folded);
  const opened = foldsAfter({ shown: "wt2", last: "b", rows: withGroup(), folded });
  assert.deepEqual([opened.unfold, opened.last, [...opened.folded]], [A_FOLD, "wt2", []]);
  assert.deepEqual([...folded], [A_FOLD], "the folds it was given changed");
});

test("foldsAfter: a click with no change of the shown space to decide folds or unfolds its group alone", () => {
  const folded = new Set([JSON.stringify(["", "/b/.git"])]);
  const fold = foldsAfter({ shown: "b", last: "b", rows: withGroup(), folded, hand: { key: A_FOLD, fold: true } });
  assert.deepEqual([fold.unfold, fold.last, [...fold.folded]], [null, "b", [...folded, A_FOLD]]);
  const unfold = foldsAfter({ shown: "b", last: "b", rows: withGroup(), folded: fold.folded, hand: { key: A_FOLD, fold: false } });
  assert.deepEqual([unfold.unfold, unfold.last, [...unfold.folded]], [null, "b", [...folded]]);
  assert.deepEqual([...fold.folded], [...folded, A_FOLD], "the folds it was given changed");
});

test("foldsAfter: a fold by hand while a change of the shown space into that group is not yet decided leaves the group folded, its parent lit", () => {
  const rows = withGroup();
  const click = foldsAfter({ shown: "wt2", last: "b", rows, folded: new Set(), hand: { key: A_FOLD, fold: true } });
  assert.deepEqual([click.unfold, click.last, [...click.folded]], [null, "wt2", [A_FOLD]]);
  const drawing = foldsAfter({ shown: "wt2", last: click.last, rows, folded: click.folded });
  assert.deepEqual([drawing.unfold, [...drawing.folded]], [null, [A_FOLD]]);
  assert.deepEqual(litIds(drawnCards({ rows: shownIn(rows, "wt2"), folded: drawing.folded })), ["main"]);
});

test("foldsAfter: a fold by hand of one group while the shown space's change into another folded group is not yet decided still opens that other group", () => {
  const rows = visualOrder([inRepo("main", "/a/.git"), inRepo("wt1", "/a/.git", { linked: true }), inRepo("b", "/b/.git"), inRepo("bwt", "/b/.git", { linked: true })]);
  const B_FOLD = JSON.stringify(["", "/b/.git"]);
  const click = foldsAfter({ shown: "bwt", last: "main", rows, folded: new Set([B_FOLD]), hand: { key: A_FOLD, fold: true } });
  assert.deepEqual([click.unfold, click.last, [...click.folded]], [B_FOLD, "bwt", [A_FOLD]]);
  const drawing = foldsAfter({ shown: "bwt", last: click.last, rows, folded: click.folded });
  assert.deepEqual([...drawing.folded], [A_FOLD]);
  assert.deepEqual(litIds(drawnCards({ rows: shownIn(rows, "bwt"), folded: drawing.folded })), ["bwt"]);
});

test("foldsAfter: a fold by hand while the shown space's row waits for its git still opens the group when the space lands in it", () => {
  const waiting = [...withGroup(), pending("wt3")];
  const click = foldsAfter({ shown: "wt3", last: "b", rows: waiting, folded: new Set(), hand: { key: A_FOLD, fold: true } });
  assert.deepEqual([click.unfold, click.last, [...click.folded]], [null, "b", [A_FOLD]]);
  const landed = visualOrder([inRepo("main", "/a/.git"), inRepo("wt1", "/a/.git", { linked: true }), inRepo("b", "/b/.git"), inRepo("wt2", "/a/.git", { linked: true }), outsideRepo("home"), inRepo("wt3", "/a/.git", { linked: true })]);
  const drawing = foldsAfter({ shown: "wt3", last: click.last, rows: landed, folded: click.folded });
  assert.deepEqual([drawing.unfold, drawing.last, [...drawing.folded]], [A_FOLD, "wt3", []]);
  assert.deepEqual(litIds(drawnCards({ rows: shownIn(landed, "wt3"), folded: drawing.folded })), ["wt3"]);
});

// A real order of spaces: P a repo's own checkout with worktrees c1 and c2 under it, A, X and Y
// other repos, and the rows main.js would hand visualOrder for it.
const REPO_OF = { P: ["/a/.git", false], c1: ["/a/.git", true], c2: ["/a/.git", true], A: ["/b/.git", false], X: ["/x/.git", false], Y: ["/y/.git", false] };
const rowsOf = (order) => order.map((id) => inRepo(id, REPO_OF[id][0], { linked: REPO_OF[id][1] }));

test("dropPlace: a card let go on a folded parent from above lands after the parent's last hidden space", () => {
  const order = ["A", "P", "c1", "c2", "X"];
  const index = dropPlace({ order, from: "A", onto: "P", hidden: ["c1", "c2"] });
  assert.equal(index, 4);
  assert.deepEqual(moved(order, [{ id: "A", index }]), ["P", "c1", "c2", "A", "X"]);
});

test("a drop just below a folded parent leaves the real order as drawn: no nesting move to make", () => {
  const order = ["A", "P", "c1", "c2", "X"];
  const after = moved(order, [{ id: "A", index: dropPlace({ order, from: "A", onto: "P", hidden: ["c1", "c2"] }) }]);
  assert.deepEqual(plannedMoves(after, ids(visualOrder(rowsOf(after)))), []);
});

test("dropPlace: from below, a card lands just above the one it is let go on, a folded parent among them", () => {
  const order = ["P", "c1", "c2", "X", "Y"];
  assert.deepEqual(moved(order, [{ id: "Y", index: dropPlace({ order, from: "Y", onto: "P", hidden: ["c1", "c2"] }) }]), ["Y", "P", "c1", "c2", "X"]);
  assert.deepEqual(moved(order, [{ id: "Y", index: dropPlace({ order, from: "Y", onto: "X", hidden: [] }) }]), ["P", "c1", "c2", "Y", "X"]);
});

test("dropPlace: a card let go on one that hides nothing lands just past it, as before any fold", () => {
  const order = ["A", "X", "Y"];
  assert.equal(dropPlace({ order, from: "A", onto: "X", hidden: [] }), 2);
  assert.equal(dropPlace({ order, from: "A", onto: "Y", hidden: [] }), 3);
  assert.equal(dropPlace({ order, from: "Y", onto: "A", hidden: [] }), 1);
});

// The real order matches the drawn one once the moves that keep worktrees under their repo are
// made; until then a hidden space can be apart from the others, as one just made is. And
// `hidden` names them as the last drawing had them, where the real order is read at the drop.
test("dropPlace: from above, a card lands after the last of the hidden spaces in the real order, wherever they are and in whatever order hidden names them", () => {
  assert.equal(dropPlace({ order: ["A", "P", "c1", "X", "c2"], from: "A", onto: "P", hidden: ["c1", "c2"] }), 5);
  assert.equal(dropPlace({ order: ["A", "P", "c2", "c1", "X"], from: "A", onto: "P", hidden: ["c1", "c2"] }), 4);
});

test("a folded parent let go on another card moves, and the nesting moves bring its hidden spaces under it", () => {
  for (const [order, onto, drawn] of [[["P", "c1", "c2", "X", "Y"], "X", ["X", "P", "c1", "c2", "Y"]], [["A", "P", "c1", "c2"], "A", ["P", "c1", "c2", "A"]]]) {
    const dropped = moved(order, [{ id: "P", index: dropPlace({ order, from: "P", onto, hidden: [] }) }]);
    const target = ids(visualOrder(rowsOf(dropped)));
    assert.deepEqual(target, drawn);
    assert.deepEqual(moved(dropped, plannedMoves(dropped, target)), drawn);
  }
});

// A space in a checkout (`top`) of a repo with these `checkouts`, as its place's look found them.
const opened = (id, top, checkouts, { repo = "/a/.git", machine = null, nested = false } = {}) => ({ w: { id, machine }, g: { repo: JSON.stringify([machine, repo]), linked: top !== repo.slice(0, -5), top, checkouts }, nested });
const more = (rows) => unopened(rows).map((r) => r.more);

test("unopened: a repo's card says how many of its checkouts no space is in", () => {
  assert.deepEqual(more([opened("main", "/a", ["/a", "/wt/x", "/wt/y"])]), [2]);
});

test("unopened: a checkout opened as a space is not counted, by any space of the repo", () => {
  const all = ["/a", "/wt/x", "/wt/y"];
  assert.deepEqual(more([opened("main", "/a", all), opened("x", "/wt/x", all, { nested: true })]), [1, 0]);
  assert.deepEqual(more([opened("main", "/a", all), opened("x", "/wt/x", all, { nested: true }), opened("y", "/wt/y", all, { nested: true })]), [0, 0, 0]);
});

test("unopened: only the first card of a repo says it", () => {
  const all = ["/a", "/wt/x"];
  assert.deepEqual(more([opened("main", "/a", all), opened("again", "/a", all)]), [1, 0]);
});

test("unopened: worktrees whose repo's own checkout is closed count it, on the first of them", () => {
  const all = ["/a", "/wt/x", "/wt/y"];
  assert.deepEqual(more([opened("x", "/wt/x", all), opened("y", "/wt/y", all)]), [1, 0]);
});

test("unopened: a space in a checkout the list does not name yet opens none of the listed", () => {
  const before = ["/a", "/wt/x"];
  assert.deepEqual(more([opened("main", "/a", before), opened("new", "/wt/new", before, { nested: true })]), [1, 0]);
});

test("unopened counts from one list, the first the repo's spaces know", () => {
  assert.deepEqual(more([opened("main", "/a", ["/a", "/wt/x"]), opened("x", "/wt/x", ["/a", "/wt/x", "/wt/y"], { nested: true })]), [0, 0]);
  assert.deepEqual(more([opened("x", "/wt/x", null), opened("y", "/wt/y", ["/a", "/wt/x", "/wt/y"])]), [1, 0]);
});

// The list and a place's top are two runs of git: this ties the form of one to the other's.
test("unopened: a space in a submodule, as git answers for it, has nothing more to open", () => {
  const repo = "/code/super/.git/modules/libs/sub";
  const g = gitInfo(refs({ top: "/code/super/libs/sub", repo, list: ran(block(repo, head, "branch refs/heads/main")) }));
  assert.deepEqual(more([{ w: { id: "sub", machine: null }, g, nested: false }]), [0]);
});

// Neither is text a card draws: the list and a place's top are matched as git wrote them.
test("unopened: a folder is matched to the letter, however long or oddly spaced its name", () => {
  const odd = `/Code/My  Project/${"d".repeat(300)} `;
  const list = ran(block("/code/lanternhall", head, "branch refs/heads/main") + block(odd, head, "branch refs/heads/feat/cards"));
  const g = gitInfo(refs({ top: odd, list }));
  assert.equal(g.top, odd);
  assert.deepEqual(g.checkouts, ["/code/lanternhall", odd]);
  assert.deepEqual(more([{ w: { id: "odd", machine: null }, g, nested: false }]), [1]);
});

test("unopened: a checkout inside another is its own, open only when a space is in it", () => {
  const all = ["/a", "/a/.claude/worktrees/x"];
  assert.deepEqual(more([opened("main", "/a", all)]), [1]);
  assert.deepEqual(more([opened("x", "/a/.claude/worktrees/x", all)]), [1]);
});

test("unopened: a repo says it once, with another repo's card between its own", () => {
  const all = ["/a", "/wt/x"];
  const rows = [opened("a", "/a", all), opened("b", "/b", ["/b", "/wt/b"], { repo: "/b/.git" }), opened("again", "/a", all)];
  assert.deepEqual(more(rows), [1, 1, 0]);
});

// A list with nothing in it is an answer (a submodule's repo with no worktree), not a gap.
test("unopened: a list known to be empty is the repo's list, not passed over for a later one", () => {
  const repo = "/code/super/.git/modules/libs/sub";
  const rows = [opened("sub", "/code/super/libs/sub", [], { repo }), opened("fix", "/wt/fix", ["/wt/fix", "/wt/y"], { repo })];
  assert.deepEqual(more(rows), [0, 0]);
});

test("unopened: a space on another machine opens nothing here", () => {
  const all = ["/a", "/wt/x"];
  assert.deepEqual(more([opened("main", "/a", all), opened("vps-x", "/wt/x", all, { machine: "vps" })]), [1, 1]);
});

test("unopened: each repo counts its own checkouts", () => {
  const rows = [opened("a", "/a", ["/a", "/wt/x"]), opened("b", "/b", ["/b"], { repo: "/b/.git" })];
  assert.deepEqual(more(rows), [1, 0]);
});

test("unopened: a repo whose checkouts are unknown, and a space outside any repo, say nothing", () => {
  assert.deepEqual(more([opened("main", "/a", null), outsideRepo("home"), unanswered("away")]), [0, 0, 0]);
});

test("unopened keeps every row as it was, in order", () => {
  const rows = [outsideRepo("home"), opened("main", "/a", ["/a", "/wt/x"])];
  assert.deepEqual(unopened(rows), [{ ...rows[0], more: 0 }, { ...rows[1], more: 1 }]);
});

const known = (key, extra = {}) => ({ key, name: key, run: [key], installed: true, ...extra });

test("worktreeAgent is Claude Code as the app's table starts it", () => {
  const claudeCode = known("claude", { name: "Claude Code" });
  assert.deepEqual(worktreeAgent([known("codex"), claudeCode, known("agent")]), { name: "Claude Code", run: ["claude"] });
});

test("worktreeAgent takes a run someone set for Claude Code as given", () => {
  const mine = known("claude", { run: ["my-claude", "--verbose"] });
  assert.deepEqual(worktreeAgent([mine]).run, ["my-claude", "--verbose"]);
});

test("worktreeAgent goes by the table's key, not by a name or a program that only mentions Claude", () => {
  assert.equal(worktreeAgent([known("claude-alt", { name: "Claude Code", run: ["claude"] })]), null);
});

test("worktreeAgent does not ask whether it is installed: that differs per machine", () => {
  assert.deepEqual(worktreeAgent([known("claude", { installed: false })]), { name: "claude", run: ["claude"] });
});

test("worktreeAgent's name is one line of plain text, its run is as the table gives it", () => {
  const odd = known("claude", { name: "Claude\nCode\u202e " + "x".repeat(300), run: ["my claude", "--a\nb"] });
  const agent = worktreeAgent([odd]);
  assert.equal(agent.name, "Claude Code " + "x".repeat(188));
  assert.deepEqual(agent.run, ["my claude", "--a\nb"]);
});

test("worktreeAgent is nobody while the agents are not known, or Claude Code is not among them", () => {
  assert.equal(worktreeAgent(null), null);
  assert.equal(worktreeAgent([]), null);
  assert.equal(worktreeAgent([known("codex")]), null);
});

test("worktreeAgent is nobody when Claude Code has nothing to run", () => {
  assert.equal(worktreeAgent([known("claude", { run: [] })]), null);
  assert.equal(worktreeAgent([known("claude", { run: undefined })]), null);
  assert.equal(worktreeAgent([known("claude", { run: [""] })]), null);
  assert.equal(worktreeAgent([known("claude", { run: [" "] })]), null);
});

test("worktreeAgent goes by Claude Code's own name when the table gives it none", () => {
  assert.equal(worktreeAgent([known("claude", { name: undefined })]).name, "Claude Code");
  assert.equal(worktreeAgent([known("claude", { name: " \n" })]).name, "Claude Code");
});

// The run is handed on as a command and its arguments: nothing else is one.
test("worktreeAgent is nobody when Claude Code's run is not a list of words", () => {
  assert.equal(worktreeAgent([known("claude", { run: "claude" })]), null);
  assert.equal(worktreeAgent([known("claude", { run: ["claude", 3] })]), null);
  assert.equal(worktreeAgent([known("claude", { run: ["claude", null] })]), null);
  assert.equal(worktreeAgent([known("claude", { run: { 0: "claude", length: 1 } })]), null);
});

test("context.js is byte for byte the copy in agents-context", () => {
  const mine = readFileSync(new URL("./context.js", import.meta.url));
  const theirs = readFileSync(new URL("../agents-context/context.js", import.meta.url));
  assert.ok(mine.equals(theirs), "spaces-cards/context.js and agents-context/context.js differ: change both, they cannot import each other");
});
