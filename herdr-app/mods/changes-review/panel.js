// How the history of the branches, the list of branches and the buttons to the remote look. Each part is given its colors,
// what it shows and what a click on it does.

import { PathBuilder, div, svg } from "gpui-kit";
import { Scrollbar, h_flex, v_flex, v_virtual_list } from "gpui-base";
import { agoOf, nameOf } from "./model.js";
import { ICONS, OWN, button, popup } from "./parts.js";

const ROW = 26;
const LANE = 12;
const EDGE = 13;
// Lanes past this many are drawn over the last one, so a wild history leaves room for its words.
const MOST_LANES = 7;

const x = (lane) => EDGE + Math.min(lane, MOST_LANES - 1) * LANE;

// A line is made once: the same few make up every history, and a path that each frame made anew would stay in memory.
const made = new Map();
const pathOf = (kind, from, to, loose) => {
  const key = `${kind}${from} ${to} ${loose}`;
  let path = made.get(key);
  if (path) return path;
  const [a, b] = [x(from), x(to)];
  const middle = ROW / 2;
  const pen = PathBuilder.stroke(1.5);
  if (kind === "past") pen.move_to(a, 0).line_to(a, ROW);
  else if (kind === "into") { pen.move_to(a, 0); if (a === b) pen.line_to(b, middle); else pen.curve_to(b, middle, a, middle); }
  else { pen.move_to(a, middle); if (a === b) pen.line_to(b, ROW); else pen.curve_to(b, ROW, b, middle); }
  if (loose) pen.dash_array([2, 2]);
  path = pen.build();
  made.set(key, path);
  return path;
};

const toneOf = (ink, tone) => [ink.ansi5, ink.ansi4, ink.ansi3, ink.ansi6, ink.ansi2, ink.ansi1][tone % 6];

/** A row's part of the graph: the lines through it, and its dot. A ring is where the person is, and what is hollow is a
 *  merge, or not a commit yet. */
const lines = (ink, { line, kind, here, parents }, width) => {
  const el = div().relative().flex_none().h(ROW).w(EDGE * 2 + (Math.min(width, MOST_LANES) - 1) * LANE);
  const draw = (path, tone) => el.child(window.paint_path(path, toneOf(ink, tone)).absolute().top(0).left(0).size_full());
  for (const { at, tone, loose } of line.past) draw(pathOf("past", at, at, loose), tone);
  for (const { at, tone, loose } of line.into) draw(pathOf("into", at, line.at, loose), tone);
  for (const { at, tone, loose } of line.out) draw(pathOf("out", line.at, at, loose), tone);
  if (line.at === null) return el;
  const color = toneOf(ink, line.tone);
  const [size, border] = here ? [10, 2] : kind === "work" || parents.length > 1 ? [8, 1.5] : [7, 0];
  const dot = div().absolute().left(x(line.at) - size / 2).top((ROW - size) / 2).size(size).rounded(size / 2);
  return el.child(border ? dot.bg(ink.background).border(border).border_color(color) : dot.bg(color));
};

const pill = (ink, { kind, name, there }, tone) => {
  const isHere = kind === "here";
  const color = isHere ? ink.background : kind === "head" ? tone : ink.muted;
  const icon = { far: "cloud", tag: "tag" }[kind];
  return h_flex().h(16).px(5).gap(4).min_w(24).max_w(132).flex_shrink(1).items_center().rounded(4).border_1().text_size(10.5).text_color(color)
    .border_color(isHere || kind === "head" ? tone : ink.border).bg(isHere ? tone : "#00000000")
    .when(isHere, (el) => el.font_semibold())
    .when(Boolean(icon), (el) => el.child(svg(`${OWN}/${icon}.svg`).size(9).flex_none()))
    .child(div().min_w(0).truncate().child(name))
    .when(Boolean(there), (el) => el.child(svg(`${OWN}/cloud.svg`).size(9).flex_none()));
};

/** One row of the history. */
const historyRow = (ink, row, { width, lit, roomy, work, font, now }) => {
  const on = row.key === lit;
  const el = h_flex().w_full().h(ROW).pr(16).gap(6).items_center().text_size(12).cursor_pointer().when(on, (el) => el.bg(ink.selected)).hover((s) => s.bg(ink.hover))
    .child(lines(ink, row, width));
  const say = (text, side) => el.child(div().flex_1().min_w(0).truncate().text_color(on ? ink.foreground : ink.muted).child(text)).child(div().flex_none().text_size(11).text_color(ink.dim).child(side));
  if (row.kind === "work") say("Uncommitted changes", work);
  else {
    const tone = toneOf(ink, row.line.tone);
    const shown = row.badges.slice(0, roomy ? 4 : 2);
    el.children(shown.map((badge) => pill(ink, badge, tone)))
      .when(row.badges.length > shown.length, (el) => el.child(div().flex_none().text_size(10.5).text_color(ink.dim).child(`+${row.badges.length - shown.length}`)))
      .child(div().flex_1().min_w(80).truncate().text_color(on || row.here ? ink.foreground : row.parents.length > 1 ? ink.dim : ink.muted).child(row.subject))
      .when(row.isMine, (el) => el.child(svg(`${OWN}/up.svg`).size(11).flex_none().text_color(ink.come)))
      .when(roomy, (el) => el.child(div().flex_none().font_family(font).text_size(10.5).text_color(ink.dim).child(row.short)).child(div().flex_none().w(96).truncate().text_size(11).text_color(ink.dim).child(row.author)))
      .child(div().flex_none().w(26).flex().justify_end().text_size(11).text_color(ink.dim).child(agoOf(row.at, now)));
  }
  return el;
};

/** The history: what is not committed, then every branch's commits, newest first. A click on a row puts it on the page. */
export const history = (ink, { rows, list, acts, ...look }) => div().id("history").relative().flex_none().bg(ink.background)
  .child(v_virtual_list("history-rows", rows.length, ROW, (i) => rows[i].key, ({ start, end }) => rows.slice(start, end).map((row) => historyRow(ink, row, look)))
    .track_scroll(list).size_full().on_item_click((key, cx) => acts.lookAt(key, cx)))
  .child(Scrollbar.vertical("history-rows").viewport_from_layout().absolute().inset_0());

/** The three things done with a remote. What there is to do has its count, and what goes on says so. Each keeps its place
 *  as the others change, and a second click right after the first, which may be on another one by then, does nothing. */
export const remoteKeys = (ink, { push, behind, upstream, going, tight, acts }) => {
  if (push === null) return [];
  const many = (n) => `${n} commit${n === 1 ? "" : "s"}`;
  const there = `${push.remote}/${push.to}`;
  const isDue = push.isFirst || push.commits > 0;
  const once = (press) => (cx, e) => { if (!(e?.click_count > 1)) press(cx); };
  const words = (at, busy, idle, n) => (tight ? (going === at ? "…" : n ? String(n) : null) : going === at ? busy : idle);
  return [
    button(ink, "fetch", { icon: "fetch", label: words("Fetching", "Fetching…", null), quiet: true, tip: `Ask ${push.remote} what is new. No file here changes.` }, once(acts.fetch)),
    push.isFirst ? null : button(ink, "pull", { icon: "down", label: words("Pulling", "Pulling…", behind ? `Pull ${behind}` : "Pull", behind), on: behind > 0, quiet: true, tone: behind ? ink.foreground : ink.dim, tip: behind ? `Bring in ${many(behind)} of ${upstream}` : `Bring in what is new on ${upstream}` }, once(acts.pull)),
    button(isDue ? { ...ink, raised: ink.solid, hover: ink.solid } : ink, "push", {
      icon: "up", label: words("Pushing", "Pushing…", push.isFirst ? "Publish" : push.commits ? `Push ${push.commits}` : "Push", push.commits),
      quiet: !isDue, tone: isDue ? ink.solid_foreground : ink.dim,
      tip: push.isFirst ? `Put this branch on ${push.remote}, as ${there}` : push.commits ? `Send ${many(push.commits)} to ${there}` : `${there} has every commit of this branch`,
    }, once(acts.push)),
  ].filter(Boolean);
};

/** The branches, to go to one by a click or by some letters of its name, and a new one by a name that none has. */
export const branchList = (ink, { heads, far, current, name, filter, width, height, now, acts }) => {
  const row = (id, on, icon, press, ...inside) => h_flex().id(id).h(28).flex_none().px(8).gap(8).items_center().rounded(6).text_size(12.5).cursor_pointer()
    .when(on, (el) => el.bg(ink.selected)).hover((s) => s.bg(ink.hover)).on_click((_e, cx) => press(cx))
    .child(svg(icon).size(12).flex_none().text_color(ink.dim)).children(inside);
  const word = (text) => div().flex_1().min_w(0).truncate().text_color(ink.foreground).child(text);
  const small = (text, color = ink.dim) => div().flex_none().text_size(11).text_color(color).child(text);
  const title = (text) => div().h(22).px(8).pt(6).flex_none().text_size(10.5).text_color(ink.dim).child(text);
  const first = heads.find((one) => one.name !== current)?.name ?? far[0]?.name;
  const lit = (one) => filter.text !== "" && one === first;
  return popup(ink, "branches", acts.pressOut).top(34).left(10).w(Math.min(460, width - 20)).max_h(height - 20)
    .child(h_flex().h(36).flex_none().px(10).gap(8).items_center().border_b(1).border_color(ink.border).child(svg(`${ICONS}/search.svg`).size(13).flex_none().text_color(ink.dim)).child(filter.box))
    .child(v_flex().id("branches-list").flex_1().min_h(0).p(5).overflow_y_scroll()
      .children(heads.slice(0, 200).map((one) => row(`branch-${one.name}`, lit(one.name) || (filter.text === "" && one.name === current), `${ICONS}/${one.name === current ? "check" : "git-branch"}.svg`, (cx) => acts.goTo(one, cx),
        word(nameOf(one.name)), ...(one.ahead ? [small(`↑${one.ahead}`, ink.come)] : []), ...(one.behind ? [small(`↓${one.behind}`)] : []), ...(one.gone ? [small("gone from the remote")] : one.upstream ? [] : [small("only here")]), small(agoOf(one.at, now)))))
      .when(far.length > 0, (el) => el.child(title("Only on the remote"))
        .children(far.slice(0, 200).map((one) => row(`branch-${one.name}`, lit(one.name), `${OWN}/cloud.svg`, (cx) => acts.goTo(one, cx), word(nameOf(one.branch)), small(nameOf(one.remote)), small(agoOf(one.at, now))))))
      .when(name !== null, (el) => el.child(row("branch-new", first === undefined, `${ICONS}/plus.svg`, (cx) => acts.branchOff(name, cx), word(`New branch ${name}`), small(`from ${current === null ? "here" : nameOf(current)}`))))
      .when(!heads.length && !far.length && name === null, (el) => el.child(div().p(8).text_size(12).text_color(ink.dim).child("No branch by that name, and none can have it"))));
};
