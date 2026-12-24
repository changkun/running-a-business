// Practice 8: the 25 customers who left, one slip each, sorted into pigeonholes by reason, and
// one note whose stated reason changes once the usage record is laid beside it.
import { defineFigure, type Lang } from "bookkit/figures/types.ts";
import { el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { arrow, markers, measure } from "./lib/cards.ts";
import { block, key, paper } from "./lib/scene-1.ts";

// New and old customers by reason, as in the chapter's table.
const HOLES: Array<[number, number]> = [[8, 1], [2, 3], [1, 3], [1, 2], [0, 3], [0, 1]];
const labels = {
  zh: { s: "25 张里有 9 张放在“没有用起来”，其中 8 张是新客户的，先处理这一格。", note: "放进格子以前，先对照使用记录。客户说“太贵”，记录却是六周没有登录，更可能是没有用起来。", says: "客户说", quote: "“太贵”", log: "使用记录", fact: "六周没有登录", names: "没有用起来|换了别家，缺少功能|付款失败|觉得价格不值|不再需要|不明", new: "新客户，12 张", old: "老客户，13 张", first: "先处理", cheap: "没有决定离开" },
  en: { s: "Of the 25 slips, 9 are under “Never got going”, 8 of them from new customers. Start here.", note: "Check the usage record before you sort a slip. A customer who says “too expensive” but has not logged in for six weeks more likely never got going.", says: "The customer says", quote: "“Too expensive”", log: "Usage record", fact: "No login for six weeks", names: "Never got going|Went elsewhere, missing feature|Payment failed|Not worth the price|No longer needed|Unknown", new: "New customers, 12 slips", old: "Old customers, 13 slips", first: "Start here", cheap: "Did not decide to leave" },
};
function render(W: number, lang: Lang, uid: string): string {
  const L = labels[lang], top = say([L.s, L.note], W), narrow = W < 480, cols = narrow ? 2 : 3, names = L.names.split("|");
  const legend = key(4, top.bottom + 14, W - 8, [{ c: R.other, t: L.new }, { c: R.cash, t: L.old }]);
  // The two papers that decide where a slip goes.
  const y0 = legend.bottom + 8, nw = narrow ? (W - 26) / 2 : 176, nh = narrow && lang === "en" ? 74 : 60, note = (x: number, t: string, s: string) => paper(x, y0, nw, nh) + text(x + 12, y0 + 20, t, { "font-size": TYPE.small, class: "fig-t-muted" }) + block(x + 12, y0 + 41, s, nw - 18, { size: TYPE.label, cls: "fig-t-strong" }).svg;
  const n2 = 8 + nw + (narrow ? 10 : 18), pair = note(8, L.says, L.quote) + note(n2, L.log, L.fact);
  // The shelf.
  const sy = y0 + nh + 30, fr = 7, hw = (W - fr * (cols + 1)) / cols, sh = narrow ? 32 : 40, name = 40, hh = sh + name + 18, rows = HOLES.length / cols, H = rows * (hh + fr) + fr;
  const slipW = Math.min(narrow ? 14 : 19, (hw - 14) / 9 - 2);
  const holes = HOLES.map(([a, b], i) => {
    const x = fr + (i % cols) * (hw + fr), y = sy + fr + Math.floor(i / cols) * (hh + fr), base = y + sh + 14, hot = i === 0, tail = hot ? L.first : i === 2 ? L.cheap : "";
    const slips = Array.from({ length: a + b }, (_v, j) => {
      const sx = x + 8 + j * (slipW + 2), up = (j * 5) % 3, c = j < a ? R.other : R.cash;
      return el("rect", { x: sx, y: base - sh + up, width: slipW, height: sh - up, rx: 1.5, fill: C.paper }) + el("rect", { x: sx, y: base - sh + up, width: slipW, height: sh - up, rx: 1.5, fill: c, "fill-opacity": 0.3, stroke: c, "stroke-width": 1.1 }) + el("path", { d: [8, 13, 18].map((d) => `M${sx + 3},${base - sh + up + d}h${slipW - 6}`).join(""), stroke: c, "stroke-width": 1.3 });
    });
    const n = String(a + b), nm = block(x + 8, base + 17, names[i], hw - 22 - measure(n, TYPE.title, true), { size: narrow ? TYPE.small : TYPE.body, cls: "fig-t-strong", lh: 14 });
    return el("rect", { x, y, width: hw, height: hh, rx: 2, fill: C.panel, stroke: hot ? R.other : C.rule, "stroke-width": hot ? 2.4 : 1 }) + slips.join("") + el("line", { x1: x, x2: x + hw, y1: base, y2: base, stroke: C.ink3 }) + el("rect", { x: x + 1, y: base + 1, width: hw - 2, height: y + hh - base - 2, fill: C.paper }) + nm.svg +
      text(x + hw - 8, base + 18, n, { "text-anchor": "end", "font-size": TYPE.title, class: "fig-t-strong" }) + (tail ? text(x + 8, nm.bottom, tail, { "font-size": TYPE.small, class: hot ? "" : "fig-t-muted", fill: hot ? R.other : undefined }) : "");
  });
  const shelf = el("rect", { x: 0, y: sy, width: W, height: H, rx: 4, fill: C.ink3, "fill-opacity": 0.28 });
  // Both papers lead to the first hole.
  const jx = fr + hw / 2, my = y0 + nh + 13, join = el("path", { d: `M${8 + nw / 2},${y0 + nh + 4}V${my}M${n2 + nw / 2},${y0 + nh + 4}V${my}H${Math.min(jx, 8 + nw / 2)}`, fill: "none", stroke: C.ink2, "stroke-width": 1.3 });
  return svg(W, sy + H + 4, `${L.s} ${L.note}`, markers(uid, { a: C.ink2 }), top.svg, legend.svg, pair, shelf, ...holes, join, arrow(jx, my, jx, sy + fr + 4, uid, "a", C.ink2, 1.3));
}
export default defineFigure({ name: "cancellation-notes", title: { en: "Slips of the customers who left, sorted by reason", zh: "按原因分格的流失记录" }, labels, params: {}, render: (st, lang) => render(st.w, lang, st.uid), describe: (_st, lang) => `${labels[lang].s} ${labels[lang].note}` });
