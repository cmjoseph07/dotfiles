// How the pane's rows and bars look. Each part is given its colors, what it shows and what a click on it does.

import { div, svg } from "gpui-kit";
import { h_flex, v_flex } from "gpui-base";
import { seen } from "./diff.js";
import { HEIGHT, agoOf, canDiscard, nameOf, piecesAt, splitPath, squaresOf } from "./model.js";

const ICONS = "mods/workspace-chrome";
const OWN = "mods/changes-review";

/** The colors of the pane, from the theme's: a theme names none for a line that came or went. The tint of a word lies on
 *  that of its line, so its part is what is missing there to the tint of such a word ("A diff's tints", docs/ranch/SPEC.md). */
export const inks = (t) => ({
  ...t,
  come: t.ansi4, gone: t.ansi1,
  comeLine: `${t.ansi4}1a`, goneLine: `${t.ansi1}1f`,
  comeWord: `${t.ansi4}1c`, goneWord: `${t.ansi1}26`,
  code: { word: t.ansi2, text: t.ansi3, note: t.muted, number: t.ansi3, call: t.ansi6, type: t.ansi4 },
});

const stop = (_e, cx) => cx.stop_propagation();

/** A small button with a picture, a word or both. */
export const button = (ink, id, { icon, label, tip, on = false, quiet = false, tone = null, down = stop, room = 300, more = false }, press) =>
  h_flex().id(id).h(22).px(label ? 7 : 4).gap(5).flex_none().items_center().rounded(5).text_size(11.5).cursor_pointer()
    .text_color(tone ?? (on ? ink.foreground : ink.muted)).bg(on ? ink.selected : quiet ? "#00000000" : ink.raised)
    .hover((s) => s.bg(ink.hover).text_color(tone ?? ink.foreground))
    .on_mouse_down("left", down)
    .on_click((e, cx) => { cx.stop_propagation(); press(cx, e); })
    .when(Boolean(tip), (el) => el.tooltip(tip))
    .when(Boolean(icon), (el) => el.child(svg(icon.includes("/") ? icon : `${OWN}/${icon}.svg`).size(13).flex_none()))
    .when(Boolean(label), (el) => el.child(div().max_w(room).truncate().child(label)))
    .when(more, (el) => el.child(svg(`${ICONS}/chevron-down.svg`).size(11).flex_none()));

const count = (ink, add, del) => h_flex().flex_none().gap(5).text_size(11.5)
  .when(add > 0 || del === 0, (el) => el.child(div().text_color(ink.come).child(`+${add}`)))
  .when(del > 0, (el) => el.child(div().text_color(ink.gone).child(`−${del}`)));

const squares = (ink, add, del) => {
  const [green, red] = squaresOf(add, del);
  return h_flex().flex_none().gap(1).children([0, 1, 2, 3, 4].map((i) => div().size(7).rounded(1).bg(i < green ? ink.come : i < green + red ? ink.gone : ink.border)));
};

const LETTER = { A: "come", D: "gone", R: "ansi2", C: "ansi2", M: "ansi3" };
const letter = (ink, file) => div().w(12).flex_none().text_size(11.5).font_semibold().text_color(ink[file.conflict ? "gone" : LETTER[file.status]] ?? ink.muted).child(file.conflict ? "!" : file.status);

const badge = (color, text) => div().px(5).h(16).flex().items_center().flex_none().rounded(4).text_size(10.5).text_color(color).bg(`${color}22`).child(text);

export const tick = (ink, on) => div().size(14).flex_none().flex().items_center().justify_center().rounded(4).border_1()
  .border_color(on ? ink.accent : ink.dim).bg(on ? ink.accent : "#00000000")
  .when(on, (el) => el.child(svg(`${ICONS}/check.svg`).size(10).text_color(ink.accent_foreground)));

/** A path that gives up its folder before its name as the room gets small. */
const path = (ink, file) => {
  const [folder, name] = splitPath(file.path);
  return h_flex().flex_1().min_w(0).items_center().text_size(12.5)
    .child(div().min_w(0).flex_shrink(30).truncate().text_color(ink.dim).child(folder))
    .child(div().min_w(0).max_w(320).truncate().font_medium().text_color(ink.foreground).child(name));
};

/** A file's head: a click on it folds the file, and its buttons act on the whole of it. */
export const fileHead = (ink, { file, folded, view, own, pinned, narrow, acts }) => {
  const id = `${pinned ? "pin" : "head"}-${file.path}`;
  return h_flex().id(id).w_full().h(HEIGHT.file).px(10).gap(7).items_center().cursor_pointer()
    .bg(ink.raised).border_1().border_color(ink.border)
    .when(!folded, (el) => el.rounded_t(7)).when(folded, (el) => el.rounded(7))
    .on_click((_e, cx) => acts.fold(file, cx))
    .child(svg(`${ICONS}/chevron-${folded ? "right" : "down"}.svg`).size(13).flex_none().text_color(ink.dim))
    .child(letter(ink, file))
    .child(path(ink, file))
    .when(view === "changed", (el) => el.child(badge(ink.ansi3, "changed since viewed")))
    .when(file.conflict, (el) => el.child(badge(ink.gone, "conflict")))
    .when(own && file.staged, (el) => el.child(badge(ink.come, file.unstaged ? "partly staged" : "staged")))
    .when(file.binary, (el) => el.child(div().flex_none().text_size(11.5).text_color(ink.dim).child("not text")))
    .when(!file.binary, (el) => el.child(count(ink, file.add, file.del)).when(!narrow, (el) => el.child(squares(ink, file.add, file.del))))
    .when(own, (el) => el.child(button(ink, `${id}-stage`, { icon: `${ICONS}/${file.staged && !file.unstaged ? "minus" : "plus"}.svg`, quiet: true, tip: file.staged && !file.unstaged ? "Unstage this file" : "Stage this file" }, (cx) => acts.stage(file, cx))))
    .when(own && canDiscard(file), (el) => el.child(button(ink, `${id}-drop`, { icon: "undo", quiet: true, tip: "Discard this file's changes (can be undone)" }, (cx, e) => acts.discard(file, null, cx, e))))
    .when(file.status !== "D", (el) => el.child(button(ink, `${id}-open`, { icon: "open", quiet: true, tip: "Open in IDE" }, (cx) => acts.open(file, null, cx))))
    .child(h_flex().id(`${id}-view`).h(22).px(5).gap(5).flex_none().items_center().rounded(5).text_size(11.5).text_color(view === "viewed" ? ink.foreground : ink.muted)
      .hover((s) => s.bg(ink.hover)).on_mouse_down("left", stop)
      .on_click((_e, cx) => { cx.stop_propagation(); acts.view(file, cx); })
      .tooltip("Mark as viewed. It comes back when the file changes again.")
      .child(tick(ink, view === "viewed")).when(!narrow, (el) => el.child("Viewed")));
};

const side = (ink, el) => el.border_l(1).border_r(1).border_color(ink.border);

/** What stands over a hunk: the lines hidden there, the code the hunk is in, and what can be done with the hunk. */
export const gap = (ink, { row, font, here, own, acts }) => {
  const id = `gap-${row.key}`;
  const more = row.hidden > 0;
  return side(ink, h_flex().id(id).w_full().h(row.h).px(8).gap(8).items_center().bg(here ? `${ink.ansi5}40` : `${ink.ansi5}14`).text_color(ink.muted).text_size(11.5)
    .child(h_flex().id(`${id}-more`).h(20).px(5).gap(5).flex_none().items_center().rounded(4)
      .when(more, (el) => el.cursor_pointer().hover((s) => s.bg(ink.hover).text_color(ink.foreground)).tooltip("Show more lines").on_click((_e, cx) => acts.grow(row, cx)))
      .when(more, (el) => el.child(svg(`${OWN}/unfold.svg`).size(12).flex_none()))
      .child(more ? `${row.hidden} line${row.hidden === 1 ? "" : "s"}` : row.i > 0 ? "" : row.file.status === "A" ? "New file" : row.file.status === "D" ? "Removed file" : "Start of file"))
    .child(div().flex_1().min_w(0).truncate().font_family(font).child(seen(row.hunk.about)))
    .child(button(ink, `${id}-say`, { icon: "comment", quiet: true, tip: "Comment on this change" }, (cx) => acts.sayHunk(row, cx)))
    .when(own && canDiscard(row.file), (el) => el.child(button(ink, `${id}-drop`, { icon: "undo", quiet: true, tip: "Discard this change (can be undone)" }, (cx, e) => acts.discard(row.file, row.hunk, cx, e)))));
};

export const tail = (ink, { row, acts }) => side(ink, h_flex().id(`tail-${row.key}`).w_full().h(row.h).px(13).gap(5).items_center().bg(ink.surface).text_color(ink.dim).text_size(11.5).cursor_pointer()
  .hover((s) => s.text_color(ink.foreground)).on_click((_e, cx) => acts.grow(row, cx))
  .child(svg(`${OWN}/unfold.svg`).size(12).flex_none()).child("Show more lines"));

export const note = (ink, { row, acts }) => side(ink, h_flex().w_full().h(row.h).px(14).gap(10).items_center().text_size(12).text_color(ink.muted).child(row.text)
  .when(row.file.late === true, (el) => el.child(button(ink, `late-${row.key}`, { label: "Show it" }, (cx) => acts.late(row.file, cx)))));

/** One line of code: its number, its sign, and its text in pieces that each stand at their own column. */
export const line = (ink, { row, size, high, wide, gutter, font, picked, acts }) => {
  const { line: one } = row;
  const kind = one.kind;
  const rows = piecesAt(row);
  const word = kind === "+" ? ink.comeWord : ink.goneWord;
  const tint = kind === "+" ? ink.comeLine : kind === "-" ? ink.goneLine : null;
  return side(ink, div().w_full().h(row.h).relative().when(tint !== null, (el) => el.bg(tint)).when(picked, (el) => el.bg(`${ink.accent}38`))
    .child(h_flex().id(`no-${row.key}`).absolute().left(0).top(0).w(gutter).h(row.h).pr(8).justify_end().items_start().cursor_pointer()
      .text_size(size - 1.5).line_height(`${high}px`).font_family(font).text_color(picked ? ink.foreground : kind === "+" ? ink.come : kind === "-" ? ink.gone : ink.dim)
      .hover((s) => s.bg(`${ink.accent}55`))
      .on_mouse_down("left", (e, cx) => { cx.stop_propagation(); acts.pick(row, e, cx); })
      .child(String(kind === "-" ? one.old : one.now)))
    .when(kind !== " ", (el) => el.child(div().absolute().left(gutter + 4).top(0).h(high).line_height(`${high}px`).font_family(font).text_size(size).text_color(kind === "+" ? ink.come : ink.gone).child(kind === "+" ? "+" : "−")))
    .children(rows.flatMap((pieces, at) => pieces.filter((piece) => piece.marked || piece.text.trim() !== "").map((piece) =>
      div().absolute().left(gutter + 18 + piece.at * wide).top(at * high).h(high).line_height(`${high}px`).font_family(font).text_size(size).whitespace_nowrap()
        .text_color(piece.marked && piece.kind === "note" ? ink.foreground : ink.code[piece.kind] ?? ink.foreground)
        .when(piece.marked, (el) => el.w(piece.width * wide).bg(word).rounded(2))
        .child(piece.text)))));
};

const placeWord = ({ side: at, from, to }) => `${at === "-" ? "old " : ""}line${from === to ? "" : "s"} ${from === to ? from : `${from}-${to}`}`;

export const comment = (ink, { row, gutter, font, acts }) => {
  const { comment: one } = row;
  const state = one.lost ? ["Code changed since", ink.come] : one.sent ? ["Sent", ink.muted] : ["Not sent yet", ink.ansi3];
  return side(ink, div().w_full().h(row.h).pl(gutter).pr(10).py(4).bg(ink.surface)
    .child(v_flex().id(`say-${one.id}`).size_full().px(10).py(6).rounded(7).border_1().border_color(ink.border).bg(ink.raised).overflow_hidden()
      .child(h_flex().h(18).gap(8).items_center().text_size(11).text_color(ink.dim)
        .child(svg(`${OWN}/comment.svg`).size(11).flex_none())
        .child(div().child(placeWord(one)))
        .child(badge(state[1], state[0]))
        .child(div().flex_1())
        .when(!one.sent && !one.lost, (el) => el.child(button(ink, `say-${one.id}-edit`, { label: "Edit", quiet: true }, (cx) => acts.edit(one, cx))))
        .child(button(ink, `say-${one.id}-drop`, { icon: `${ICONS}/x.svg`, quiet: true, tip: one.sent ? "Put away" : "Delete" }, (cx) => acts.unsay(one, cx))))
      .children(row.wraps.map((text) => div().h(18).line_height("18px").font_family(font).text_size(12).text_color(ink.foreground).whitespace_nowrap().child(text || " ")))));
};

/** The box a comment is written in: under its lines, or by itself over the first file where its own file is gone. */
export const write = (ink, { row, gutter, box, place, editing, acts }) => (row.file ? side(ink, div().pl(gutter).pr(10).py(4).bg(ink.surface)) : div().pb(HEIGHT.space)).w_full().h(row.h)
  .child(v_flex().id("write").size_full().p(8).gap(7).rounded(7).border_1().border_color(ink.accent).bg(ink.raised).on_mouse_down("left", stop)
    .child(div().flex_1().min_h(0).px(4).text_size(12.5).text_color(ink.foreground).child(box))
    .child(h_flex().h(22).flex_none().gap(7).items_center().text_size(11).text_color(ink.dim)
      .child(div().flex_1().min_w(0).truncate().child(!row.file ? `On ${seen(place.path)}, which is no longer here` : place.lost ? "The code this is on has changed since" : `On ${placeWord(place)}`))
      .child(button(ink, "write-no", { label: "Cancel", quiet: true }, (cx) => acts.cancel(cx)))
      .child(button(ink, "write-yes", { label: editing ? "Save" : "Add comment  ⌘↵", on: true }, (cx) => acts.say(cx)))));

/** Every file as a piece of one strip, as wide as its change is large: where one is, and what is left to view. */
export const strip = (ink, { files, viewed, here, acts }) => h_flex().id("strip").flex_1().min_w(0).h(16).gap(files.length > 80 ? 0 : 2).items_center().overflow_hidden().children(files.map((file) => {
  const done = viewed(file) === "viewed";
  const sum = file.add + file.del;
  const now = here?.path === file.path;
  return h_flex().id(`strip-${file.path}`).h(16).min_w(1).flex_grow(Math.log2(2 + sum)).flex_basis(0).items_center().cursor_pointer().tooltip(`${seen(file.path)}  +${file.add} −${file.del}${done ? "  viewed" : ""}`)
    .on_click((_e, cx) => acts.go(file, cx))
    .child(h_flex().w_full().h(now ? 12 : 6).rounded(2).overflow_hidden().opacity(done && !now ? 0.3 : 1)
      .child(div().h_full().flex_basis(0).flex_grow(sum ? file.add : 1).bg(ink.come)).child(div().h_full().flex_basis(0).flex_grow(sum ? file.del : 0).bg(ink.gone)));
}));

export const popup = (ink, id, close) => v_flex().id(id).absolute().rounded(9).border_1().border_color(ink.border).bg(ink.popover).shadow_lg().on_mouse_down("left", stop)
  .on_mouse_down_out(close);

/** The list of files, to go to one by a click or by some letters of its name. */
export const fileList = (ink, { files, viewed, here, filter, acts, width, height }) => popup(ink, "files-popup", acts.pressOut).top(4).left(10).w(Math.min(560, width - 20)).max_h(height - 20)
  .child(h_flex().h(36).flex_none().px(10).gap(8).items_center().border_b(1).border_color(ink.border).child(svg(`${ICONS}/search.svg`).size(13).flex_none().text_color(ink.dim)).child(filter))
  .child(v_flex().id("files-list").flex_1().min_h(0).p(5).overflow_y_scroll()
    .when(files.length === 0, (el) => el.child(div().p(8).text_size(12).text_color(ink.dim).child("No file by that name")))
    .children(files.slice(0, 300).map((file) => h_flex().id(`pick-${file.path}`).h(27).flex_none().px(7).gap(7).items_center().rounded(6).cursor_pointer()
      .when(here?.path === file.path, (el) => el.bg(ink.selected)).hover((s) => s.bg(ink.hover)).on_click((_e, cx) => acts.go(file, cx))
      .child(tick(ink, viewed(file) === "viewed")).child(letter(ink, file)).child(path(ink, file)).child(count(ink, file.add, file.del)))));

/** What there is to look at: what is not committed, the branch, or one of the last commits, the one that Enter takes lit. */
export const menu = (ink, { lit, list, base, commits, now, width, height, pick, close }) => {
  const item = (id, on, title, side, press) => h_flex().id(id).h(28).flex_none().px(8).gap(8).items_center().rounded(6).text_size(12.5).cursor_pointer()
    .when(on, (el) => el.bg(ink.selected)).hover((s) => s.bg(ink.hover)).on_click((_e, cx) => press(cx))
    .child(div().flex_1().min_w(0).truncate().text_color(ink.foreground).child(title)).child(div().flex_none().text_size(11).text_color(ink.dim).child(side));
  return popup(ink, "scopes", close).top(34).left(10).w(Math.min(480, width - 20)).max_h(Math.min(460, height - 20)).p(5)
    .child(item("scope-work", lit.kind === "work", "Uncommitted", "what is not in a commit yet", (cx) => pick({ kind: "work" }, cx)))
    .when(base !== null, (el) => el.child(item("scope-branch", lit.kind === "branch", `Since ${nameOf(base.name)}`, `${base.commits} commit${base.commits === 1 ? "" : "s"} and what is not committed`, (cx) => pick({ kind: "branch" }, cx))))
    .when(commits.length > 0, (el) => el.child(div().h(1).my(5).flex_none().bg(ink.border))
      .child(v_flex().id("scope-commits").flex_1().min_h(0).overflow_y_scroll().track_scroll(list)
        .children(commits.map((one) => item(`scope-${one.id}`, lit.id === one.id, one.subject, `${one.short} · ${agoOf(one.at, now)}`, (cx) => pick({ kind: "commit", id: one.id }, cx))))));
};

/** What stands over the first file: how large the change is, what it is made of and what stands out in it. */
export const overview = (ink, { add, del, facts, scope, base, commit, commits, words, now, go, pickCommit }) => {
  const tones = { bad: ink.gone, look: ink.ansi3, good: ink.come };
  const mine = scope.kind === "branch" ? commits.slice(0, Math.min(4, base?.commits ?? 0)) : [];
  const left = scope.kind === "branch" ? (base?.commits ?? 0) - mine.length : 0;
  return v_flex().size_full().pt(10).gap(8)
    .when(scope.kind === "commit" && Boolean(commit), (el) => el.child(h_flex().h(12).gap(8).items_center().text_size(11.5).text_color(ink.dim).child(`${commit.author} · ${agoOf(commit.at, now)} · ${commit.short}`)))
    .child(h_flex().h(20).gap(10).items_center()
      .child(div().flex_1().min_w(0).truncate().text_size(14.5).font_semibold().text_color(ink.foreground).child(commit ? commit.subject : words[0].toUpperCase() + words.slice(1)))
      .child(div().flex_none().text_size(13).child(count(ink, add, del))).child(squares(ink, add, del)))
    .child(h_flex().h(18).gap(6).items_center().overflow_hidden().children(facts.map((fact, i) => {
      const color = tones[fact.tone] ?? ink.muted;
      return badge(color, fact.text).id(`fact-${i}`).when(Boolean(fact.path), (el) => el.cursor_pointer().hover((s) => s.bg(`${color}44`)).tooltip(seen(fact.path)).on_click((_e, cx) => go(fact.path, cx)));
    })))
    .when(Boolean(commit?.body), (el) => el.child(v_flex().children(commit.body.split("\n").slice(0, 6).map((text) => div().h(17).truncate().text_size(12).text_color(ink.muted).child(text || " ")))))
    .when(mine.length > 0, (el) => el.child(v_flex().children(mine.map((one, i) => h_flex().id(`since-${one.id}`).h(20).gap(8).items_center().rounded(4).text_size(12).text_color(ink.muted).cursor_pointer().hover((s) => s.text_color(ink.foreground))
      .on_click((_e, cx) => pickCommit(one.id, cx)).child(div().w(58).flex_none().text_color(ink.dim).child(one.short)).child(div().flex_1().min_w(0).truncate().child(one.subject))
      .child(div().flex_none().text_size(11).text_color(ink.dim).child(i === mine.length - 1 && left > 0 ? `and ${left} more` : agoOf(one.at, now)))))));
};

export { ICONS, OWN, stop };
