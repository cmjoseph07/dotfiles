// The usage readout: how full the Claude Code limits are and when each resets. Every decision is
// in model.js; this file reads the feed, draws, and holds its block to the height of what it draws.

import { View, div } from "gpui-kit";
import { v_flex, h_flex } from "gpui-base";
import { checking, home, layout, props, readTextFile, run, theme } from "herdr";
import { FOOT, HEADER, ROW, blockHeight, feedPath, heldKey, isRail, judge, labelWidth, limitRows, moves, ownBlock, parseHeld, railCell, resizeTo, tooltip } from "./model.js";

// Label, percent and reset text have one width each, so the rows line up and the bar takes the rest.
const limitRow = (row, width, t) =>
  h_flex().h(ROW).flex_none().px(16).gap(4).items_center()
    .child(div().w(width).flex_shrink(1).min_w(0).truncate().text_color(t.muted).child(row.label))
    .child(div().flex_1().min_w(0).h(4).rounded(2).bg(t.border).overflow_hidden()
      .child(div().h_full().w(`${row.fill}%`).rounded(2).bg(row.color ?? t.dim)))
    .child(div().w(28).flex_none().text_right().text_color(row.color ?? t.dim).child(row.percent))
    .child(div().w(56).flex_none().text_right().text_size(10.5).text_color(t.dim).child(row.reset ?? ""));

export default class Usage extends View {
  init(_props, cx) {
    this.feed = feedPath(home(), props()?.feed);
    this.held = parseHeld(localStorage.getItem(heldKey(this.feed)), Date.now());
    if (checking()) return;
    // The time left, the - of a passed limit and the age in the tooltip move with no new reading.
    // With nothing held nothing moves, and a redraw is the whole window's.
    cx.timer.every(30000, (cx) => { if (moves(this.held)) cx.notify(); });
    cx.timer.every(5000, (cx) => this.readFeed(cx));
    this.readFeed(cx);
  }

  // Rereads the feed; holds and redraws only when the judge changed a reading.
  readFeed(cx) {
    cx.spawn(async (cx) => {
      const text = await readTextFile(this.feed).catch(() => null);
      const next = judge(this.held, text, Date.now());
      if (JSON.stringify(next) === JSON.stringify(this.held)) return;
      this.held = next;
      localStorage.setItem(heldKey(this.feed), JSON.stringify(next));
      cx.notify();
    });
  }

  render() {
    const t = theme();
    const now = Date.now();
    // Under 160px the readout is one cell, as the spaces and agents lists are a rail there.
    const rail = isRail(layout());
    const limits = limitRows(this.held, now);
    const wanted = blockHeight(limits, rail);
    // The app keeps the size outside the layout file, and a start, a reload and an edit of that
    // file each end here: the layout is live data, so a size that is not the height draws again.
    const height = resizeTo(ownBlock(layout()), wanted, checking());
    if (height !== null) run("layout.resize", { id: "usage", px: height });
    if (!wanted) return div();
    // One tooltip for the whole readout, and no handler for a click.
    const frame = (el) => el.id("usage").size_full().bg(t.chrome).border_t(1).border_color(t.border).tooltip(tooltip(this.held, now));
    if (rail) {
      const cell = railCell(limits);
      return frame(h_flex()).justify_center().items_center().text_size(11.5).text_color(cell.color ?? t.dim).child(cell.text);
    }
    const width = labelWidth(limits);
    return frame(v_flex()).pb(FOOT).text_size(11).whitespace_nowrap().overflow_hidden()
      .child(h_flex().h(HEADER).flex_none().px(16).pt(6).items_center()
        .child(div().text_size(11.5).font_medium().text_color(t.dim).child("Usage")))
      .children(limits.map((row) => limitRow(row, width, t)));
  }
}
