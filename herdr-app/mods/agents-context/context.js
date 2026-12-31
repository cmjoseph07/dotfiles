// Pure decisions for the context readout: no herdr or gpui-kit import, so Node can test them.
//
// The feed is one JSON file per Herdr terminal, written by ~/.claude/statusline.sh. Any local
// process can write that folder, so a file counts only when it has exactly the expected shape.

const PLAIN_ID = /^[A-Za-z0-9_-]{1,64}$/;

/** The feed file of a terminal on this machine, or null when its address is not a plain id
 *  (a terminal on another machine, `vps/t7`, has no feed here). */
export function feedPath(home, address) {
  return typeof address === "string" && PLAIN_ID.test(address) ? `${home}/.cache/herdr-context/${address}.json` : null;
}

const PLAIN_ACCOUNT = /^[A-Za-z0-9][A-Za-z0-9._+-]{0,63}$/;
const named = (account) => (typeof account === "string" && PLAIN_ACCOUNT.test(account) ? account : null);

export function limitsPath(home, account) {
  return named(account) ? `${home}/.cache/herdr-usage/limits-${account}.json` : null;
}

const amount = (n, min) => (Number.isFinite(n) && n >= min ? n : null);

/** A feed file's text as `{ percent, tokens, window }`, or null when there is nothing to show:
 *  the file is missing or malformed, its percentage is not a number from 0 to 100, or it was
 *  not written between its terminal's start (`startedMs`) and `nowMs`. A feed older than its
 *  terminal belongs to an earlier terminal that had the same address. */
export function parseFeed(text, startedMs, nowMs) {
  const feed = fresh(text, startedMs, nowMs);
  if (!feed) return null;
  const used = feed.used_percentage;
  if (!Number.isFinite(used) || used < 0 || used > 100) return null;
  const tokens = amount(feed.tokens, 0);
  return { percent: Math.round(used), tokens, window: windowOf(used, tokens, amount(feed.window, 1)) };
}

/** The window a percentage is of. The feed's own counts only while the tokens are that percentage
 *  of it, to the whole number: Claude Code 2.1.339 names 1M beside a percentage of 400k
 *  (2026-12-08, 18% at 71,909 tokens). Otherwise it is the roundest number the tokens are that
 *  percentage of, and null when two as round would do, as under 3% of 400k. At 100% the tokens
 *  may be past the window, so the feed's own counts however far under them it is. Without the
 *  tokens there is nothing to hold the feed's window to. */
function windowOf(used, tokens, named) {
  if (tokens == null) return named;
  const least = (tokens * 100) / (used + 0.5), most = used > 0.5 ? (tokens * 100) / (used - 0.5) : Infinity;
  if (named != null && (named >= least || used >= 100) && named <= most) return named;
  if (most < 1 || most === Infinity) return null;
  let step = 1;
  while (step * 10 <= most) step *= 10;
  for (; step >= 1; step /= 10) {
    const first = Math.ceil(least / step) * step;
    if (first <= most) return first + step > most ? first : null;
  }
  return null;
}

/** A feed file's text as its JSON object, or null unless it was written between its
 *  terminal's start and now. */
function fresh(text, startedMs, nowMs) {
  let feed;
  try { feed = JSON.parse(text); } catch { return null; }
  if (!feed || typeof feed !== "object") return null;
  const written = feed.written_at;
  return [written, startedMs, nowMs].every(Number.isFinite) && written >= startedMs && written <= nowMs ? feed : null;
}

// A name as text to draw: a string with its control characters out, null when nothing is left.
const shown = (name) => (typeof name === "string" && name.replace(/[\u0000-\u001f\u007f-\u009f]/g, "")) || null;

export function parseModel(text, startedMs, nowMs) {
  const feed = fresh(text, startedMs, nowMs);
  if (!feed) return null;
  const model = shown(feed.model), effort = shown(feed.effort), account = named(feed.account);
  return model || effort || account ? { model, effort, account } : null;
}

/** The color a percentage is read in, by its name in `theme()`: `dim`, so a list of readouts stays
 *  quiet until one needs attention, `working` from 70 and `blocked` from 90. The thresholds are
 *  those the status line had while it printed the context, until 2026-11-30 (its `sev_color`). */
export function band(percent) {
  return percent >= 90 ? "blocked" : percent >= 70 ? "working" : "dim";
}

function compact(n) {
  if (n < 1000) return String(Math.round(n));
  if (n < 999_500) return `${Math.round(n / 1000)}k`;
  return `${Number((n / 1_000_000).toFixed(1))}M`;
}

/** The readout's tooltip. */
export function describe({ percent, tokens, window }) {
  const head = `Context ${percent}%`;
  return tokens == null || window == null ? head : `${head} - ${compact(tokens)} of ${compact(window)} tokens`;
}
