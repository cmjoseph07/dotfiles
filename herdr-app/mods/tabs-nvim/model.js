// Pure decisions for a tab's Neovim: no herdr or gpui-kit import, so Node can test them.
// What a press does with them is in nvim.js.

export const TOAST = {
  remote: "Files, Changes and IDE open on this computer's spaces only.",
  missing: "nvim was not found.",
  bare: "This Neovim has no herdr module: see nvim/README.md.",
  folder: "This tab has no folder to open.",
  tab: "This tab's id cannot name a socket for Neovim.",
  stuck: "Neovim's pane did not open in this tab.",
  silent: "Neovim did not answer.",
  name: "Neovim takes no folder with a control character in its name.",
  lone: "Neovim is this tab's only pane, and hiding it would close the tab.",
  loneChanges: "Changes is this tab's only pane, and closing it would close the tab.",
  noChanges: "The Changes pane did not open in this tab.",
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

// What a Neovim needs before it starts, made ready by its own terminal, in one program: its folder of sockets, for its
// owner alone, and no file where its socket, $3, is to be. A socket some Neovim still listens on stays, and nothing
// starts. The program is then Neovim, so its pane closes when it ends. Herdr takes a shell with "$@" in its text for what
// it is to start, so the pane has Neovim's picture from the first, and a title until Neovim gives it one, where Herdr would
// show the terminal's number.
const START = `command -v nvim > /dev/null || exit 127
mkdir -p "\${3%/*}" && chmod 700 "\${3%/*}" || exit 1
if [ -e "$3" ]; then
  SOCKET=$3 nvim --clean --headless --cmd 'lua vim.cmd(pcall(vim.fn.sockconnect, "pipe", vim.env.SOCKET) and "qall!" or "7cquit")' > /dev/null 2>&1
  [ $? = 7 ] || exit 3
  rm -f "$3" || exit 1
fi
printf '\\033]2;Neovim\\007'
exec "$@"`;

/** What a tab's Neovim is started as. Its config makes the call it is given, which shows what it is started for. */
export const nvimArgv = (socket, expr) => ["/bin/sh", "-c", START, "sh", "nvim", "--listen", socket, "--cmd", `let g:herdr_start = ${vimString(expr)}`];

/** What asks why no Neovim came up: the same, with a program that does nothing in its place. What a start wrote is gone
 *  with its terminal. */
export const checkArgv = (socket) => ["/bin/sh", "-c", START, "sh", "true", "--listen", socket];

/** The label of a tab's Neovim, as `hc label` takes it. With null for the tab it takes the label off. */
export const labelOf = (tab) => `${LABEL}=${tab ?? ""}`;

/** The terminals with the label each was given here, by its address: its tab, or null where the label was taken off.
 *  Herdr lists that up to half a second later, and until then a Neovim would pass for a shell. */
export const labeled = (terminals, given) => terminals.map((terminal) => (given.has(terminal.address) ? { ...terminal, labels: { ...terminal.labels, [LABEL]: given.get(terminal.address) } } : terminal));

/** The labels given here that Herdr does not list yet. From then on its word counts, as anyone may set a label by `hc`. */
export const unlisted = (terminals, given) => new Map([...given].filter(([address, tab]) => (terminals.find((one) => one.address === address)?.labels?.[LABEL] ?? null) !== tab));

const carries = (terminal, tab) => terminal.state === "live" && terminal.labels?.[LABEL] === tab;

/** The live terminals that carry a tab's label, shown or hidden. */
export const nvimOf = (terminals, tab) => terminals.filter((terminal) => carries(terminal, tab));

/** Whether a terminal was started as a Neovim that listens on the socket, by whatever words: one that runs since before
 *  an update of this mod may have others than nvimArgv gives now, and is a Neovim all the same. */
export const startedOn = (terminal, socket) => Array.isArray(terminal.argv) && terminal.argv.includes(socket);

export const runsShell = (terminal) => terminal.program?.key === "shell";

/** Whether only a ping can tell if a tab's Neovim is still there: its terminal was started as one, and runs a shell. */
export const isDoubtful = (terminal, socket) => startedOn(terminal, socket) && runsShell(terminal);

/** Every live terminal labeled as a Neovim of this work, by its address. */
export const nvimTerminals = (terminals) =>
  terminals.filter((terminal) => terminal.state === "live" && typeof terminal.labels?.[LABEL] === "string").map((terminal) => terminal.address);

/** A labeled terminal that is no longer the tab's Neovim: Herdr puts a shell where a lost terminal was, with its
 *  labels, and a Neovim that ended leaves a socket that refuses a call. A refusal alone does not tell: a socket
 *  whose file was removed by hand refuses too, and its Neovim runs on with what it has not saved. So a shell has
 *  to run there, by the key of the program Herdr reads in the terminal now. */
export const lost = (terminal, socket, ping) => !startedOn(terminal, socket) || (ping === "refused" && runsShell(terminal));

/** Whether what is left of a lost Neovim, the shell Herdr put there, is the person's by now, so no press ends it: the
 *  link was `clicked` in it, another program runs in it, or its pane is the `only` one of a shell in the tab. */
export const theirs = (terminal, clicked, only) => terminal.address === clicked || !runsShell(terminal) || only;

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

/** The folders a press may come from: those of the shell panes of this computer, each once. */
export const foldersOf = (panes, nvims) => [...new Set(panes.filter((pane) => isShell(pane, nvims) && !pane.terminal.includes("/") && pane.cwd).map((pane) => pane.cwd))];

/** The program that asks git for the top of the repo each folder is in. */
export const topsArgv = (folders) => ["/bin/sh", "-c", `for dir; do top=$(git -C "$dir" rev-parse --show-toplevel 2> /dev/null); printf '%s\\0' "\${top:-$dir}"; done`, "sh", ...folders];

/** What it answered: each folder with its top, which is the folder as it is outside a repo, and where git did not run. */
export const topsIn = (folders, result) => {
  const tops = result?.code === 0 ? result.stdout.split("\0") : [];
  return folders.map((folder, i) => [folder, tops[i] || folder]);
};

/** The pane a tab is zoomed on, when it hides the tab's Neovim, else null. */
export const zoomedElsewhere = (panes, tab, nvimPane) => panes.find((pane) => pane.tab === tab && pane.zoomed && pane.pane !== nvimPane)?.pane ?? null;

/** Whether a pane is its tab's only one, of a terminal or of a mod: parking it would close the tab. */
export const loneIn = (panes, tab, pane) => pane !== null && panes.every((other) => other.tab !== tab || other.pane === pane);

/** The mod whose pane shows a repo's changes, and what its pane is called. */
export const CHANGES = { mod: "changes-review", name: "Changes" };

/** A tab's panes of the changes: one, but for the moment a new one takes the place of another, and for a tab where
 *  one was opened by hand beside it. */
export const pagesIn = (panes, tab) => panes.filter((pane) => pane.mod === CHANGES.mod && pane.tab === tab);

/** A tab's pane of the changes, or null for none: of two, the one with the keyboard. */
export const changesOf = (panes, tab) => { const pages = pagesIn(panes, tab); return pages.find((pane) => pane.focused) ?? pages[0] ?? null; };

/** The folder each page was opened for, by its pane, is kept in the mod's own storage under this key: Herdr says it
 *  of no mod's pane, and keeps the pane's id with the tab, so what is kept holds after a restart. */
export const PAGES = "pages";

/** The folders of the pages, read back from their text, and none from what is no such text. */
export const pagesOf = (text) => {
  let pages;
  try { pages = JSON.parse(text); } catch { return {}; }
  return pages !== null && typeof pages === "object" ? pages : {};
};

/** The folders of the pages with one page more, and without those whose pane is gone. */
export const keepPage = (pages, panes, pane, dir) => ({ ...Object.fromEntries(Object.entries(pages).filter(([id]) => panes.some((one) => one.pane === id))), [pane]: dir });

/** What a press of Changes does. The right half holds the changes or Neovim, never both: opened, the changes take
 *  Neovim's place, and Neovim runs on hidden. `changes` is the tab's pane of them, null for none; `nvim` is the pane
 *  of the tab's Neovim, null while there is none to see. `page` is the folder the shown page was opened for, null for
 *  one with none on record, and `dir` the one the press is for, null until git has said it and in a tab with no
 *  terminal: where the two differ the page is another repo's, and a new one opens in its place. */
export const pressChanges = ({ busy, machine, folder, zoomed, changes, lone, nvim, page = null, dir = null }) => {
  if (busy) return { act: "drop" };
  if (machine !== null) return { act: "toast", say: TOAST.remote };
  if (changes?.focused) return lone ? { act: "toast", say: TOAST.loneChanges } : { act: "close" };
  if (changes && (dir === null || dir === page)) return { act: "focus", unzoom: zoomed };
  if (changes) return { act: "open", unzoom: zoomed };
  if (folder === null && nvim === null) return { act: "toast", say: TOAST.folder };
  return { act: "open", unzoom: zoomed };
};

// The word of a Neovim's title and the button it lights. With no view open the title says nvim, and that is IDE.
const VIEWS = new Map([["Files", "files"], ["nvim", "ide"]]);
const NAMES = new Set(VIEWS.values());
const SEPARATOR = " · ";

/** The view a Neovim's title names, by the word before the separator, and null from any other title. */
export const viewOf = (title) => {
  if (typeof title !== "string" || !title.includes(SEPARATOR)) return null;
  return VIEWS.get(title.split(SEPARATOR)[0]) ?? null;
};

/** What the three buttons show. `lit` is changes while the shown tab has the pane of them, else the view the tab's
 *  Neovim is shown on, by its pane's title, and null for none. `dim` is whether a press can open nothing there: a
 *  space of another machine, or a tab with no folder, which is one with no shell pane and no Neovim to show in its
 *  own. */
export const lights = (space, panes, terminals) => {
  const tab = space?.tabs.find((one) => one.active)?.id;
  if (tab === undefined || space.machine !== null) return { lit: null, dim: true };
  const mine = nvimOf(terminals, tab).map((terminal) => terminal.address);
  const shown = panes.find((pane) => pane.tab === tab && mine.includes(pane.terminal));
  const folder = keyboardPane(panes, tab, new Map(), nvimTerminals(terminals)) !== null;
  return { lit: changesOf(panes, tab) ? "changes" : viewOf(shown?.title), dim: !folder && mine.length === 0 };
};

// A control character: both blocks of them, U+0000 to U+001F and U+0080 to U+009F, and the delete between.
const CONTROL = /[\u0000-\u001f\u007f-\u009f]/;

/** A path travels as one Vim string: a quote is doubled, a control character is refused. */
export const vimString = (text) => {
  if (typeof text !== "string") throw new Error("no text where a path goes");
  if (CONTROL.test(text)) throw new Error("control character in a path");
  return `'${text.replaceAll("'", "''")}'`;
};

const CALL = "v:lua.require'herdr'";
const whole = (number) => (Number.isSafeInteger(number) && number >= 1 ? String(number) : "v:null");

// With no folder given it is the one Neovim is in, for a tab with no shell pane to take one from.
const place = (dir) => (dir === null ? "getcwd()" : vimString(dir));

/** The expression that shows a view in a folder, or for null in the one Neovim is in. */
export const goExpr = (view, dir) => `${CALL}.go(${vimString(view)}, ${place(dir)})`;

/** The expression that opens a file at a line and a column, each a whole number from 1 or left out. */
export const openExpr = (path, line, col, dir) => `${CALL}.open(${vimString(path)}, ${whole(line)}, ${whole(col)}, ${place(dir)})`;

// What a Cmd-click on a path goes on to as it did before: pictures, PDFs, archives and media, by their endings.
const PASSED = new Set([
  ...["png", "jpg", "jpeg", "gif", "webp", "bmp", "tif", "tiff", "heic", "heif", "avif", "ico", "icns", "svg", "psd"],
  "pdf",
  ...["zip", "tar", "gz", "tgz", "bz2", "xz", "zst", "7z", "rar", "dmg", "pkg", "jar", "iso"],
  ...["mp3", "wav", "flac", "ogg", "m4a", "aac", "mp4", "mov", "mkv", "avi", "webm", "m4v"],
]);

// A name's ending: what follows its last dot, where the name has something before that dot. A dot file has none.
const endingOf = (path) => /[^/]\.([^/.]+)$/.exec(path)?.[1].toLowerCase() ?? "";
const folderOf = (path) => path.slice(0, path.lastIndexOf("/")) || "/";

/** What a Cmd-click on a path in a terminal asks of the tab's Neovim: the file, where in it, the tab, the terminal,
 *  and the folder a Neovim is started in for it, which is the terminal's. Null for a click that passes, and so goes
 *  where it went before: no path of a file from the root, a terminal on another machine, in no tab or in a
 *  tab that is not the shown one, where Herdr opens no pane, a path with a control character, or one of the
 *  endings above. Whether a file is there is not known here: link.js asks. */
export const linkOf = ({ link, source }, shown) => {
  const path = link?.kind === "file" ? link.path : null;
  if (typeof path !== "string" || !path.startsWith("/") || CONTROL.test(path)) return null;
  if (source?.machine !== null || typeof source.tab !== "string" || source.tab !== shown) return null;
  if (PASSED.has(endingOf(path))) return null;
  return { path, line: link.line ?? null, column: link.column ?? null, tab: source.tab, terminal: source.terminal, folder: source.cwd ?? folderOf(path) };
};

/** How link.js hands a click to the shown tab bar, which runs it as it runs a press, one at a time: the click
 *  goes into the mod's own storage as text, under the key, and the mod's command says it is there. The pane of the
 *  changes has another storage, and leaves a file in what every mod of the window shares, by a symbol. */
export const HANDOFF = { key: "link", command: "open", shared: "ranch.open" };

const isPlace = (number) => number === null || (Number.isSafeInteger(number) && number >= 1);

/** What link.js handed over, read back from its text, or null for what is no click of its. */
export const handed = (text) => {
  let click;
  try { click = JSON.parse(text); } catch { return null; }
  const { path, line, column, tab, terminal, folder } = click ?? {};
  if (typeof path !== "string" || !path.startsWith("/") || ![tab, terminal, folder].every((text) => typeof text === "string")) return null;
  return isPlace(line) && isPlace(column) ? { path, line, column, tab, terminal, folder } : null;
};

/** What a press does, one row of the spec's table each. `view` is the view pressed, and null for a link, which
 *  asks for none and never hides a Neovim. `nvim` is the tab's Neovim, null for none, with its pane, null
 *  while hidden, whether that pane is its tab's only one and whether it is lost; `zoomed` is the pane the tab is
 *  zoomed on when that hides Neovim; `folder` is null for a tab with no shell pane. */
export const press = ({ view, busy, machine, socket, folder, zoomed, nvim }) => {
  if (busy) return { act: "drop" };
  if (machine !== null) return { act: "toast", say: TOAST.remote };
  if (socket === null) return { act: "toast", say: TOAST.tab };
  if (nvim?.lost) return folder === null ? { act: "toast", say: TOAST.folder } : { act: "restart", unzoom: zoomed };
  if (view !== null && nvim?.pane && nvim.focused && nvim.view === view) return nvim.lone ? { act: "toast", say: TOAST.lone } : { act: "hide" };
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

const SAID = 200;

/** What to say of a Neovim that did not come up, from what the check of its start answered. */
export const whyOf = (result) => {
  if (result?.code === 127) return TOAST.missing;
  const wrote = result?.stderr.trim();
  return result?.code && wrote ? `Neovim: ${wrote}`.slice(0, SAID) : TOAST.stuck;
};

/** What a call through --remote-expr answered, from how it ended: the view Neovim then shows, null for none, or
 *  what to say of a call that failed. A call that fails and an answer of no view both write nothing to the
 *  standard output, so the status tells them apart (nvim/tests/herdr.test.lua). A failure is told in the module's
 *  words, or else as the last error its first line names, which an error of Lua's is wrapped around. */
export const answerOf = (result) => {
  const answer = result?.stdout.trim();
  if (result?.code === 0) return { ok: true, view: NAMES.has(answer) ? answer : null };
  const wrote = result?.stderr ?? "";
  if (wrote === "" || pingOf(result) === "refused") return { ok: false, say: TOAST.silent };
  if (wrote.includes("module 'herdr' not found")) return { ok: false, say: TOAST.bare };
  const told = /herdr: .*/.exec(wrote)?.[0] ?? wrote.split("\n")[0].replace(/^.*(?=E\d+: )/, "");
  return { ok: false, say: `Neovim: ${told}`.slice(0, SAID) };
};

/** What is said of a press that ended where no rule foresaw it: a program that could not run, or ended badly. It is
 *  Neovim's, but for a press of Changes, which are a page of their own mod. */
export const failedOf = (error, view) => `${view === "changes" ? CHANGES.name : "Neovim"}: ${error?.message ?? error}`.slice(0, SAID);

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
