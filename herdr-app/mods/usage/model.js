// Pure decisions for the usage readout: no herdr or gpui-kit import, so Node can test them.
//
// The limits feed is one JSON file, written by every Claude Code session through
// ~/.claude/statusline.sh, which compares nothing. This is the judge: an idle session that
// reruns its status line writes the reading it last got, which may be older than another's.

const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

/** The feed's path: the block's `feed` prop, which a capture points at a made-up file, else the real one. */
export function feedPath(home, prop) {
  return typeof prop === "string" && prop ? prop : `${home}/.cache/herdr-usage/limits.json`;
}

/** Where the readings of one feed are held in the mod's storage. */
export const heldKey = (path) => `readings:${path}`;

const isObject = (value) => Boolean(value) && typeof value === "object" && !Array.isArray(value);

function parse(text) {
  try {
    const value = JSON.parse(text);
    return isObject(value) ? value : null;
  } catch {
    return null;
  }
}

// Any local process can write the feed, so a limit counts only under a plain name and in exactly
// the expected shape. The name becomes a label, so its length and characters are held here, and
// its first is a letter or a digit, so it has a label and is never `__proto__`.
const PLAIN_KEY = /^[a-z0-9][a-z0-9_]{0,31}$/;

// The longest a reset may lie after the write that gave it: five weeks, as no limit is known to
// run past a month. The later reset wins, so a far one, a reset in milliseconds for one, would be
// held for good and keep every true reading out.
const MAX_WINDOW = 35 * DAY;

const isReading = (r) => Boolean(r)
  && Number.isFinite(r.percent) && r.percent >= 0 && r.percent <= 100
  && Number.isFinite(r.written_at)
  && Number.isFinite(r.resets_at) && r.resets_at > 0 && r.resets_at * SECOND - r.written_at <= MAX_WINDOW;

/** How many limits have a row. The source names two; a feed that names more than six is not expected. */
const SHOWN = 6;
const FIRST = ["five_hour", "seven_day"];
const rank = (key) => (FIRST.includes(key) ? FIRST.indexOf(key) : FIRST.length);
const inOrder = (a, b) => rank(a) - rank(b) || (a < b ? -1 : 1);
/** The limits that have a row, of some readings: `5h`, then `Week`, then any other by its key, the first six. */
const shown = (readings) => Object.keys(readings).sort(inOrder).slice(0, SHOWN);

// How long a reading is held past its own reset: 8 days, as the status line keeps a context feed.
// A limit the source stops naming leaves by itself then.
const HELD_PAST_RESET = 8 * DAY;

/** The readings worth holding at `nowMs`: those whose reset did not pass more than 8 days ago, and
 *  of those the ones that have a row. */
function kept(readings, nowMs) {
  const fresh = Object.fromEntries(Object.entries(readings).filter(([, r]) => r.resets_at * SECOND >= nowMs - HELD_PAST_RESET));
  return Object.fromEntries(shown(fresh).map((key) => [key, fresh[key]]));
}

/** The held readings as they were stored, by limit: of each its three numbers, and nothing else
 *  stored beside them. One the judge would not take or hold today is dropped, one written after
 *  now among them. */
export function parseHeld(text, nowMs) {
  const stored = Object.entries(parse(text) ?? {})
    .filter(([key, r]) => PLAIN_KEY.test(key) && isReading(r) && r.written_at <= nowMs)
    .map(([key, { percent, resets_at, written_at }]) => [key, { percent, resets_at, written_at }]);
  return kept(Object.fromEntries(stored), nowMs);
}

// A name every object has, `constructor`, is no reading held.
const own = (object, key) => (Object.prototype.hasOwnProperty.call(object, key) ? object[key] : undefined);

/** The readings to hold after the feed's text is read: per limit the feed names, of the held one
 *  and the feed's, the one with the later reset, and of two with the same reset the one with the
 *  higher percent. A reading keeps the write time of the write that first gave it. A feed written
 *  after now, or a limit of another shape or with its reset beyond any window, gives no reading.
 *  With a feed or with none, what is held is kept to the readings worth holding now. */
export function judge(held, text, nowMs) {
  const feed = parse(text);
  const limits = feed?.rate_limits;
  const next = { ...held };
  if (isObject(limits) && Number.isFinite(feed.written_at) && feed.written_at <= nowMs) {
    for (const [key, limit] of Object.entries(limits)) {
      const fed = { percent: limit?.used_percentage, resets_at: limit?.resets_at, written_at: feed.written_at };
      if (!PLAIN_KEY.test(key) || !isReading(fed)) continue;
      const mine = own(held, key);
      if (!mine || fed.resets_at > mine.resets_at || (fed.resets_at === mine.resets_at && fed.percent > mine.percent)) next[key] = fed;
    }
  }
  return kept(next, nowMs);
}

const sentence = (words) => words.replace(/_+/g, " ").trim().replace(/^./, (first) => first.toUpperCase());

/** A limit's label. The source names two today, `5h` and `Week`. A further weekly limit reads as
 *  what it is of (`seven_day_opus` is "Opus"), and any other key as itself, in words. */
export function label(key) {
  if (key === "five_hour") return "5h";
  if (key === "seven_day") return "Week";
  const weekly = key.startsWith("seven_day_") ? sentence(key.slice("seven_day_".length)) : "";
  return weekly || sentence(key);
}

/** The time left to a reset: `2h 14m`, under an hour `14m`, under a minute `<1m`. */
export function timeLeft(ms) {
  if (ms < MINUTE) return "<1m";
  const minutes = Math.floor(ms / MINUTE);
  return minutes < 60 ? `${minutes}m` : `${Math.floor(minutes / 60)}h ${minutes % 60}m`;
}

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const two = (n) => String(n).padStart(2, "0");

/** A limit's reset, for its row, by the time left: under 24 hours the time left, up to 7 days the
 *  weekday and 24 hour local time (`Tue 09:00`), and beyond that the day and month (`12 Dec`).
 *  So the 5 hour limit reads its time left, and the week its weekday until its last 24 hours. */
export function resetText(resetsMs, nowMs) {
  const left = resetsMs - nowMs;
  if (left < DAY) return timeLeft(left);
  const at = new Date(resetsMs);
  return left <= 7 * DAY ? `${WEEKDAYS[at.getDay()]} ${two(at.getHours())}:${two(at.getMinutes())}` : `${at.getDate()} ${MONTHS[at.getMonth()]}`;
}

/** The warning color of a rounded percent, or null in the quiet band, where the caller uses the
 *  theme's dim. The thresholds and colors of the context readout (agents-context's `bandColor`),
 *  and a test holds the two to each other. */
export function band(percent) {
  return percent >= 90 ? "#ff5f5f" : percent >= 70 ? "#ffaf00" : null;
}

/** A row for each limit held that has one (`shown`). A limit whose own reset has passed reads `-`,
 *  with an empty bar and no reset text, until a new reading comes: the data holds no number for the
 *  new window, and 0% would be one. The fill is the rounded percent, the bar's share of its track
 *  out of 100. */
export function limitRows(held, nowMs) {
  return shown(held).map((key) => {
    const { percent, resets_at } = held[key];
    const resetsMs = resets_at * SECOND;
    if (resetsMs <= nowMs) return { key, label: label(key), passed: true, percent: "-", fill: 0, color: null, reset: null };
    const rounded = Math.round(percent);
    return { key, label: label(key), passed: false, percent: `${rounded}%`, fill: rounded, color: band(rounded), reset: resetText(resetsMs, nowMs) };
  });
}

/** The one width of every row's label, in px, so the rows line up: that of the longest label shown,
 *  no less than `Week` needs and no more than 12 characters do, where a label ends in an ellipsis. */
export function labelWidth(rows) {
  const longest = Math.min(12, Math.max(0, ...rows.map((row) => row.label.length)));
  return Math.max(30, Math.ceil(longest * 6.5) + 2);
}

// --- the block ---

/** The fixed heights the full view's is the sum of: the header, a row, and the room under the last row. */
export const HEADER = 30;
export const ROW = 20;
export const FOOT = 8;
/** The rail's height: its one cell. */
const RAIL = 34;

/** The block's height, of the rows. In the full view the header and a row for each limit shown, in
 *  the rail the one cell, and none with no row: the readout has nothing to show and draws nothing. */
export const blockHeight = (rows, rail) => (rows.length ? (rail ? RAIL : HEADER + rows.length * ROW + FOOT) : 0);

function node(tree, id) {
  if (tree?.id === id) return tree;
  for (const child of tree?.children ?? []) {
    const found = node(child, id);
    if (found) return found;
  }
  return null;
}

/** The readout's own block in the layout: the node `usage` that shows this mod, or null. The id is
 *  the one block's: a layout with two blocks of the mod would have both size this one. */
export function ownBlock(layout) {
  const block = node(layout, "usage");
  return block?.content?.mod === "usage" ? block : null;
}

/** The height to set the block to, or null to leave it: only a block whose size in the layout is
 *  another number of px is set, so the app is not left writing, and never under `herdr-app check`. */
export function resizeTo(block, height, checking) {
  const px = block?.size?.px;
  return !checking && Number.isFinite(px) && px !== height ? height : null;
}

// --- the rail ---

/** Whether the sidebar is the narrow rail: under 160px, by its width in the layout, as the spaces
 *  and agents rails go. */
export const isRail = (layout) => (node(layout, "sidebar")?.size?.px ?? Infinity) < 160;

/** The rail's one cell, of the rows: the fullest of the limits shown as a rounded percent in its
 *  band color. A limit that reads `-` is passed over; with every limit at `-` the cell reads `-`;
 *  with no limit held there is no cell. */
export function railCell(rows) {
  if (!rows.length) return null;
  const fullest = rows.filter((row) => !row.passed).sort((a, b) => b.fill - a.fill)[0];
  return fullest ? { text: fullest.percent, color: fullest.color } : { text: "-", color: null };
}

// --- the clock ---

/** Whether the readout changes by the clock alone: only while a reading is held, as the time left,
 *  the `-` of a passed limit and the age in the tooltip are all of one. */
export const moves = (held) => Object.keys(held).length > 0;

// --- the tooltip ---

/** A time as a local date and 24 hour time: `Sun 29 Nov 14:32`. */
function dateTime(ms) {
  const at = new Date(ms);
  return `${WEEKDAYS[at.getDay()]} ${at.getDate()} ${MONTHS[at.getMonth()]} ${two(at.getHours())}:${two(at.getMinutes())}`;
}

/** How long ago a reading was written: `<1m`, `14m`, `2h 5m`, and from a day on `3d 4h`. */
const age = (ms) => (ms < DAY ? timeLeft(ms) : `${Math.floor(ms / DAY)}d ${Math.floor((ms % DAY) / HOUR)}h`);

/** The one tooltip of the readout, in the full view and in the rail: a line per limit shown, in the
 *  rows' order, with its percent as given, its reset and the age of its reading. Empty with no limit
 *  held. A line is made of a label, which a plain key of 32 characters bounds, and numbers: it holds
 *  no text from outside, so it is one line of far under 200 characters. */
export function tooltip(held, nowMs) {
  return limitRows(held, nowMs).map(({ key, label: name, passed }) => {
    const { percent, resets_at, written_at } = held[key];
    const reset = dateTime(resets_at * SECOND);
    return passed
      ? `${name}: no reading since its reset, ${reset}`
      : `${name}: ${percent}%, resets ${reset}, read ${age(nowMs - written_at)} ago`;
  }).join("\n");
}
