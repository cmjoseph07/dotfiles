import { PathBuilder, div, svg } from "gpui-kit";
import { Scrollbar, h_flex, v_flex, v_virtual_list } from "gpui-base";
import { seen } from "./diff.js";
import { agoOf, nameOf, plural } from "./model.js";
import { ICONS, OWN, button, popup, popupRow, popupSearch, small } from "./parts.js";

const ROW = 26;
const LANE = 12;
const EDGE = 13;

const x = (lane) => EDGE + lane * LANE;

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

const lines = (ink, { line, kind, here, parents }, width) => {
  const el = div().relative().flex_none().h(ROW).w(EDGE * 2 + (width - 1) * LANE);
  const draw = (path, tone) => el.child(window.paint_path(path, toneOf(ink, tone)).absolute().top(0).left(0).size_full());
  for (const { at, tone, loose } of line.past) draw(pathOf("past", at, at, loose), tone);
  for (const { at, tone, loose } of line.into) draw(pathOf("into", at, line.at, loose), tone);
  for (const { at, tone, loose } of line.out) draw(pathOf("out", line.at, at, loose), tone);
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

const historyRow = (ink, row, { width, lit, roomy, work, font, now }) => {
  const on = row.key === lit;
  const el = h_flex().w_full().h(ROW).pr(16).gap(6).items_center().text_size(12).cursor_pointer().when(on, (el) => el.bg(ink.selected)).hover((s) => s.bg(ink.hover))
    .child(lines(ink, row, width));
  if (row.kind === "work") return el.child(div().flex_1().min_w(0).truncate().text_color(on ? ink.foreground : ink.muted).child("Uncommitted changes")).child(small(ink, work));
  const tone = toneOf(ink, row.line.tone);
  const shown = row.badges.slice(0, roomy ? 4 : 2);
  return el.children(shown.map((badge) => pill(ink, badge, tone)))
    .when(row.badges.length > shown.length, (el) => el.child(div().flex_none().text_size(10.5).text_color(ink.dim).child(`+${row.badges.length - shown.length}`)))
    .child(div().flex_1().min_w(80).truncate().text_color(on || row.here ? ink.foreground : row.parents.length > 1 ? ink.dim : ink.muted).child(row.subject))
    .when(row.isMine, (el) => el.child(svg(`${OWN}/up.svg`).size(11).flex_none().text_color(ink.come)))
    .when(roomy, (el) => el.child(div().flex_none().font_family(font).text_size(10.5).text_color(ink.dim).child(row.short)).child(div().flex_none().w(96).truncate().text_size(11).text_color(ink.dim).child(row.author)))
    .child(div().flex_none().w(26).flex().justify_end().text_size(11).text_color(ink.dim).child(agoOf(row.at, now)));
};

export const history = (ink, { rows, list, acts, ...look }) => div().id("history").relative().flex_none().bg(ink.background)
  .child(v_virtual_list("history-rows", rows.length, ROW, (i) => rows[i].key, ({ start, end }) => rows.slice(start, end).map((row) => historyRow(ink, row, look)))
    .track_scroll(list).size_full().on_item_click((key, cx) => acts.lookAt(key, cx)))
  .child(Scrollbar.vertical("history-rows").viewport_from_layout().absolute().inset_0());

export const remoteKeys = (ink, { push, behind, upstream, going, tight, acts }) => {
  if (push === null) return [];
  const remote = seen(push.remote);
  const there = `${remote}/${seen(push.to)}`;
  const from = seen(upstream ?? "");
  const isDue = push.isFirst || push.commits > 0;
  const once = (act) => (cx, e) => { if (!(e?.click_count > 1)) acts[act](cx); };
  const words = (busy, idle, n) => {
    if (going === busy) return tight ? "…" : `${busy}…`;
    if (tight) return n ? String(n) : null;
    return idle;
  };
  return [
    button(ink, "fetch", { icon: "fetch", label: words("Fetching", null), quiet: true, tip: `Ask ${remote} what is new. No file here changes.` }, once("fetch")),
    push.isFirst ? null : button(ink, "pull", { icon: "down", label: words("Pulling", behind ? `Pull ${behind}` : "Pull", behind), on: behind > 0, quiet: true, tone: behind ? ink.foreground : ink.dim, tip: behind ? `Bring in ${plural(behind, "commit")} of ${from}` : `Bring in what is new on ${from}` }, once("pull")),
    button(isDue ? { ...ink, raised: ink.solid, hover: ink.solid } : ink, "push", {
      icon: "up", label: words("Pushing", push.isFirst ? "Publish" : push.commits ? `Push ${push.commits}` : "Push", push.commits),
      quiet: !isDue, tone: isDue ? ink.solid_foreground : ink.dim,
      tip: push.isFirst ? `Put this branch on ${remote}, as ${there}` : push.commits ? `Send ${plural(push.commits, "commit")} to ${there}` : `${there} has every commit of this branch`,
    }, once("push")),
  ].filter(Boolean);
};

export const branchList = (ink, { heads, far, current, name, filter, width, height, now, acts }) => {
  const first = heads.find((one) => one.name !== current)?.name ?? far[0]?.name;
  const isLit = (one) => filter.text !== "" && one.name === first;
  const headRow = (one) => popupRow(ink, `branch-${one.name}`, {
    on: isLit(one) || (filter.text === "" && one.name === current),
    icon: `${ICONS}/${one.name === current ? "check" : "git-branch"}.svg`,
    title: nameOf(one.name),
    notes: [
      one.ahead > 0 && small(ink, `↑${one.ahead}`, ink.come),
      one.behind > 0 && small(ink, `↓${one.behind}`),
      one.gone && small(ink, "gone from the remote"),
      !one.upstream && small(ink, "only here"),
      small(ink, agoOf(one.at, now)),
    ].filter(Boolean),
  }, (cx) => acts.goTo(one, cx));
  const farRow = (one) => popupRow(ink, `branch-${one.name}`, {
    on: isLit(one), icon: `${OWN}/cloud.svg`, title: nameOf(one.branch), notes: [small(ink, nameOf(one.remote)), small(ink, agoOf(one.at, now))],
  }, (cx) => acts.goTo(one, cx));
  const newRow = () => popupRow(ink, "branch-new", {
    on: first === undefined, icon: `${ICONS}/plus.svg`, title: `New branch ${nameOf(name)}`, notes: [small(ink, `from ${current === null ? "here" : nameOf(current)}`)],
  }, (cx) => acts.branchOff(name, cx));
  return popup(ink, "branches", acts).top(34).left(10).w(Math.min(460, width - 20)).max_h(height - 20)
    .child(popupSearch(ink, filter.box))
    .child(v_flex().id("branches-list").flex_1().min_h(0).p(5).overflow_y_scroll()
      .children(heads.slice(0, 200).map(headRow))
      .when(far.length > 0, (el) => el.child(div().h(22).px(8).pt(6).flex_none().text_size(10.5).text_color(ink.dim).child("Only on the remote")).children(far.slice(0, 200).map(farRow)))
      .when(name !== null, (el) => el.child(newRow()))
      .when(!heads.length && !far.length && name === null, (el) => el.child(div().p(8).text_size(12).text_color(ink.dim).child("No branch by that name, and none can have it"))));
};
