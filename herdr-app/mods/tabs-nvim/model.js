// Pure decisions for a tab's Neovim: no herdr or gpui-kit import, so Node can test them.
// What a press does with them is in nvim.js.

export const TOAST = {
  remote: "Neovim panes open on this computer's spaces only.",
  missing: "nvim was not found.",
  bare: "This Neovim has no herdr module: see nvim/README.md.",
  folder: "This tab has no folder to open Neovim in.",
  tab: "This tab's id cannot name a socket for Neovim.",
  stuck: "Neovim's pane did not open in this tab.",
  silent: "Neovim did not answer.",
  name: "Neovim takes no folder with a control character in its name.",
  lone: "Neovim is this tab's only pane, and hiding it would close the tab.",
};

const LABEL = "herdr.nvim";

// A socket's path holds 104 bytes on macOS, the byte that ends it among them.
const SOCKET_BYTES = 103;

const bytes = (text) => {
  let count = 0;
  for (const character of text) {
    const point = character.codePointAt(0);
    count += point < 0x80 ? 1 : point < 0x800 ? 2 : point < 0x10000 ? 3 : 4;
  }
  return count;
};

/** A tab's socket, or null for a tab whose id cannot name one. A tab's id is any text a label gave, and the
 *  socket is a file this mod removes: an id that is no plain file name would lead out of the folder. */
export const socketOf = (home, tab) => {
  if (!/^[A-Za-z0-9_][A-Za-z0-9._-]*$/.test(tab)) return null;
  const path = `${home}/.cache/herdr-ranch-nvim/${tab}.sock`;
  return bytes(path) <= SOCKET_BYTES ? path : null;
};

/** What a tab's Neovim is started as: the program itself, so its pane closes when it ends. */
export const nvimArgv = (socket) => ["nvim", "--listen", socket];

/** The label of a tab's Neovim, as `hc label` takes it. */
export const labelOf = (tab) => `${LABEL}=${tab}`;

const carries = (terminal, tab) => terminal.state === "live" && terminal.labels?.[LABEL] === tab;

/** The live terminals that carry a tab's label, shown or hidden. */
export const nvimOf = (terminals, tab) => terminals.filter((terminal) => carries(terminal, tab));

/** Whether a terminal was started as a Neovim that listens on the socket, by any path and with any other word. */
export const startedOn = (terminal, socket) => {
  const argv = Array.isArray(terminal.argv) ? terminal.argv : [];
  return /(^|\/)nvim$/.test(argv[0] ?? "") && argv.some((word, i) => word === "--listen" && argv[i + 1] === socket);
};

/** Every live terminal labeled as a Neovim of this work, by its address. */
export const nvimTerminals = (terminals) =>
  terminals.filter((terminal) => terminal.state === "live" && typeof terminal.labels?.[LABEL] === "string").map((terminal) => terminal.address);

/** A labeled terminal that is no longer the tab's Neovim: Herdr puts a shell where a lost terminal was, with its
 *  labels, and a Neovim that ended leaves a socket that refuses a call. One that is slow to answer is not lost:
 *  a Neovim that waits at a prompt answers no call, and has its buffers. */
export const lost = (terminal, socket, ping) => !startedOn(terminal, socket) || ping === "refused";

/** The live terminals labeled for a tab that is gone: a close ends a shown Neovim and not a hidden one. */
export const orphans = (terminals, tabs) =>
  terminals.filter((terminal) => terminal.state === "live" && typeof terminal.labels?.[LABEL] === "string" && !tabs.includes(terminal.labels[LABEL]));

/** The terminals of this computer to end, by their addresses: each labeled for a tab that no space of this computer
 *  has. None before this computer's layout is read, as every tab looks gone until then. */
export const sweep = (terminals, spaces, machines) => {
  if (!machines.some((machine) => machine.name === null && machine.layout === "ready")) return [];
  const tabs = spaces.filter((space) => space.machine === null).flatMap((space) => space.tabs.map((tab) => tab.id));
  return orphans(terminals.filter((terminal) => !terminal.address.includes("/")), tabs).map((terminal) => terminal.address);
};

const isShell = (pane, nvims) => typeof pane.terminal === "string" && !nvims.includes(pane.terminal);

/** Each tab's terminal pane that last had the keyboard, a Neovim of this work left out: one step, from the map
 *  of the read before and this read of panes(). */
export const lastKeyboard = (before, panes, nvims) => {
  const here = new Set(panes.map((pane) => pane.pane));
  const last = new Map([...before].filter(([, pane]) => here.has(pane)));
  for (const pane of panes) if (pane.focused && isShell(pane, nvims)) last.set(pane.tab, pane.pane);
  return last;
};

/** The pane a press takes its folder from and a hide gives the keyboard back to: the tab's terminal pane that
 *  last had the keyboard, else its first, and null for a tab with none but a mod's or its Neovim's. */
export const keyboardPane = (panes, tab, last, nvims) => {
  const shells = panes.filter((pane) => pane.tab === tab && isShell(pane, nvims));
  return shells.find((pane) => pane.pane === last.get(tab)) ?? shells[0] ?? null;
};

/** The pane a tab is zoomed on, when it hides the tab's Neovim, else null. */
export const zoomedElsewhere = (panes, tab, nvimPane) => panes.find((pane) => pane.tab === tab && pane.zoomed && pane.pane !== nvimPane)?.pane ?? null;

/** Whether a pane is its tab's only one, of a terminal or of a mod: parking it would close the tab. */
export const loneIn = (panes, tab, pane) => pane !== null && panes.every((other) => other.tab !== tab || other.pane === pane);

const VIEWS = new Map([["Files", "files"], ["Changes", "changes"]]);
const NAMES = new Set(VIEWS.values());
const SEPARATOR = " · ";

/** The view a Neovim's title names, by the word before the separator, and null from any other title. */
export const viewOf = (title) => {
  if (typeof title !== "string" || !title.includes(SEPARATOR)) return null;
  return VIEWS.get(title.split(SEPARATOR)[0]) ?? null;
};

/** A path travels as one Vim string: a quote is doubled, a control character is refused. */
export const vimString = (text) => {
  if (typeof text !== "string") throw new Error("no text where a path goes");
  if (/[\u0000-\u001f\u007f]/.test(text)) throw new Error("control character in a path");
  return `'${text.replaceAll("'", "''")}'`;
};

const CALL = "v:lua.require'herdr'";
const whole = (number) => (Number.isSafeInteger(number) && number >= 1 ? String(number) : "v:null");

/** The expression that shows a view in a folder, for --remote-expr. */
export const goExpr = (view, dir) => `${CALL}.go(${vimString(view)}, ${vimString(dir)})`;

/** The expression that opens a file at a line and a column, each a whole number from 1 or left out. */
export const openExpr = (path, line, col, dir) => `${CALL}.open(${vimString(path)}, ${whole(line)}, ${whole(col)}, ${vimString(dir)})`;

/** What a press does, one row of the spec's table each. `nvim` is the tab's Neovim, null for none yet, with its
 *  pane, null while hidden, whether that pane is its tab's only one, and whether it is lost; `zoomed` is the pane the tab is zoomed on
 *  when that hides Neovim; `folder` is null for a tab with no shell pane. */
export const press = ({ view, busy, machine, socket, folder, zoomed, nvim }) => {
  if (busy) return { act: "drop" };
  if (machine !== null) return { act: "toast", say: TOAST.remote };
  if (socket === null) return { act: "toast", say: TOAST.tab };
  if (nvim?.lost) return folder === null ? { act: "toast", say: TOAST.folder } : { act: "restart", unzoom: zoomed };
  if (nvim?.silent) return { act: "toast", say: TOAST.silent };
  if (nvim?.pane && nvim.focused && nvim.view === view) return nvim.lone ? { act: "toast", say: TOAST.lone } : { act: "hide" };
  // A Neovim with no shell pane beside it is shown in its own folder.
  if (folder === null && nvim === null) return { act: "toast", say: TOAST.folder };
  return { act: nvim === null ? "start" : nvim.pane === null ? "show" : "go", unzoom: zoomed };
};

/** The call that asks nothing of a Neovim but an answer. */
export const PING = "1";

/** How a ping ended: a Neovim answers, or none listens on the socket, or neither is known. A call that did not
 *  end comes as null. */
export const pingOf = (result) => {
  if (result?.code === 0 && result.stdout.trim() === PING) return "answers";
  return result?.stderr.includes("E247") ? "refused" : "silent";
};

/** The call that asks a Neovim for its own folder, for a tab with no shell pane to take one from. */
export const CWD = "getcwd()";

/** The call that asks whether the config has loaded the module, which it does once it has started. */
export const READY = "luaeval('package.loaded.herdr ~= nil')";
export const readyOf = (result) => result?.code === 0 && result.stdout.trim() === "true";

const SAID = 200;

/** What a call through --remote-expr answered, from how it ended: the view Neovim then shows, null for none, or
 *  what to say of a call that failed. A call that fails and an answer of no view both write nothing to the
 *  standard output, so the status tells them apart (nvim/tests/herdr.test.lua). */
export const answerOf = (result) => {
  if (result === null) return { ok: false, say: TOAST.silent };
  const { code, stdout, stderr } = result;
  const answer = stdout.trim();
  if (code === 0) return { ok: true, view: NAMES.has(answer) ? answer : null };
  if (stderr.includes("module 'herdr' not found")) return { ok: false, say: TOAST.bare };
  const told = /herdr: [^\n]*/.exec(stderr)?.[0];
  return { ok: false, say: told ? `Neovim: ${told}`.slice(0, SAID) : TOAST.silent };
};

/** What is said of a press that ended where no rule foresaw it: a program that could not run, or ended badly. */
export const failedOf = (error) => `Neovim: ${error?.message ?? error}`.slice(0, SAID);

/** Asks, a step apart, until `ask` gives something, and gives null once `ms` have gone by on the clock, however
 *  long each ask took: an ask of a Neovim that does not answer takes seconds. The clock and the sleep are the
 *  caller's, so nothing here waits on real time. */
export const until = async (ms, ask, { now, sleep, step }) => {
  const end = now() + ms;
  for (;;) {
    const got = await ask();
    if (got) return got;
    if (now() >= end) return null;
    await sleep(step);
  }
};
