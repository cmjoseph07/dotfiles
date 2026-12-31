import { band } from "./context.js";

const SECOND = 1000;
const DAY = 24 * 60 * 60 * SECOND;
const LONGEST_WINDOW = 35 * DAY;
const HELD_PAST_RESET = 8 * DAY;
const LIMITS = [["five_hour", "5h"], ["seven_day", "Week"]];
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const two = (n) => String(n).padStart(2, "0");

export function parseLimits(text, nowMs) {
  let feed;
  try { feed = JSON.parse(text); } catch { return []; }
  const written = feed?.written_at, given = feed?.rate_limits;
  if (!given || typeof given !== "object" || !Number.isFinite(written) || !Number.isFinite(nowMs) || written > nowMs) return [];
  return LIMITS.flatMap(([key, label]) => {
    const percent = given[key]?.used_percentage, resetsMs = given[key]?.resets_at * SECOND;
    const read = Number.isFinite(percent) && percent >= 0 && percent <= 100
      && resetsMs > 0 && resetsMs - written <= LONGEST_WINDOW && resetsMs >= nowMs - HELD_PAST_RESET;
    return read ? [{ key, label, percent: resetsMs > nowMs ? Math.round(percent) : null, resetsMs }] : [];
  });
}

export function limitCells(limits) {
  return LIMITS.map(([key, label]) => {
    const percent = limits.find((limit) => limit.key === key)?.percent;
    return percent == null ? { label, text: "-", tone: "dim", fill: 0 } : { label, text: `${percent}%`, tone: band(percent), fill: percent };
  });
}

export function limitsTooltip(account, limits) {
  return [account, ...limits.map(({ label, percent, resetsMs }) => {
    const at = new Date(resetsMs);
    const reset = `${WEEKDAYS[at.getDay()]} ${two(at.getHours())}:${two(at.getMinutes())}`;
    return percent == null ? `${label}: no reading since its reset, ${reset}` : `${label}: ${percent}%, resets ${reset}`;
  })].join("\n");
}
