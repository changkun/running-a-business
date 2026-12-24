// Case 4: a sketch of the income statement page with three lines circled. The headline takes
// the last one; the operating loss stands further up.
import { defineFigure, type Lang } from "bookkit/figures/types.ts";
import { el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { euro } from "./lib/money.ts";
import { table } from "./lib/things.ts";
import { para, rect } from "./lib/scene-4.ts";
import { STATEMENT } from "../sim/scene-4.ts";

const KEYS = ["revenue", "", "", "", "operating", "interest", "fairValue", "other", "tax", "net"] as const;
const labels = {
  zh: { s: "标题用的是最后一行，净亏损 1,040 亿美元。往上看，经营亏损只有 12.6 亿。", note: "圈出的三行按编号读。第二行没有付出现金，却占净亏损的 91%。", head: "利润表", sub: "2026 年 1 至 9 月，亿美元", foot: "第 154 页", rows: "收入||||经营亏损|利息收入|公允价值变动|其他，净额|所得税|净亏损", n1: "先停在这里。主营业务亏了多少，看这一行。它是收入的 3.8%。", n2: "可转换票据等按现在的估值重新计算。公司越值钱，这一行亏得越多。", n3: "标题取自这一行。上面各项都混在里面。", news: "九个月净亏损超过 1,000 亿美元" },
  en: { s: "The headline uses the last line, a net loss of 104 billion dollars. Further up the page, the operating loss is only 1.26 billion.", note: "Read the three circled lines by number. No cash was paid for the second one, and it is 91% of the net loss.", head: "Income statement", sub: "January to September 2026, $ million", foot: "Page 154", rows: "Revenue||||Operating loss|Interest income|Change in fair value|Other, net|Income tax|Net loss", n1: "Stop here first. This line says how much the main business lost: 3.8% of revenue.", n2: "Convertible notes and similar items, valued again at today’s price. The more the company is worth, the larger this loss.", n3: "The headline takes this line. Everything above is mixed into it.", news: "Net loss of more than 100 billion dollars in nine months" },
};
// The Chinese edition counts in 100 million dollars, with two decimals.
const amount = (k: (typeof KEYS)[number], lang: Lang) => { if (!k) return ""; const v = STATEMENT[k], sign = k === "interest" ? "+" : v < 0 ? "−" : ""; return sign + (lang === "zh" ? (Math.abs(v) / 100).toFixed(2).replace(/\B(?=(\d{3})+\.)/g, ",") : euro(Math.abs(v))); };
function render(W: number, lang: Lang): string {
  const L = labels[lang], top = say([L.s, L.note], W), narrow = W < 480, m = narrow ? 8 : 16, desk = top.bottom + 12, px = m, py = desk + m, pw = narrow ? W - 2 * m : 350, row = 26, y1 = py + 74, rows = L.rows.split("|"), ph = 74 + rows.length * row + 30;
  const pad = narrow ? 34 : 38, yy = (i: number) => y1 + i * row, marks = [4, 6, 9], hand = R.loss;
  const badge = (x: number, y: number, n: number) => el("circle", { cx: x, cy: y, r: 9, fill: hand }) + text(x, y + 4, n, { "font-size": TYPE.body, "text-anchor": "middle", fill: C.paper });
  const paper = [
    rect(px + 2, py + 3, pw, ph, { fill: C.ink, "fill-opacity": 0.09 }), rect(px, py, pw, ph, { fill: C.paper, stroke: C.rule }),
    text(px + pad, py + 26, L.head, { "font-size": TYPE.title, class: "fig-t-strong" }), text(px + pad, py + 43, L.sub, { "font-size": TYPE.small, class: "fig-t-muted" }), el("line", { x1: px + pad, x2: px + pw - 20, y1: py + 52, y2: py + 52, stroke: C.ink2 }),
    ...rows.map((s, i) => {
      const y = yy(i), last = i === rows.length - 1, strong = { "font-size": TYPE.body, class: marks.includes(i) ? "fig-t-strong" : "fig-t" };
      // Lines this chapter does not quote are drawn as gray strokes.
      if (!s) return rect(px + pad, y - 7, [118, 150, 96][i - 1], 6, { rx: 3, fill: C.ink3, "fill-opacity": 0.28 }) + rect(px + pw - 68, y - 7, 44, 6, { rx: 3, fill: C.ink3, "fill-opacity": 0.28 });
      return text(px + pad, y, s, strong) + text(px + pw - 24, y, amount(KEYS[i], lang), { ...strong, "text-anchor": "end" }) + (last ? el("line", { x1: px + pad, x2: px + pw - 20, y1: y - 18, y2: y - 18, stroke: C.ink3 }) : "");
    }),
    text(px + pw / 2, py + ph - 9, L.foot, { "font-size": TYPE.small, "text-anchor": "middle", class: "fig-t-muted" }),
    // The pencil: a loop around each of the three lines.
    ...marks.map((i, k) => { const x0 = px + pad - 10, x2 = px + pw - 12, y = yy(i) - 4; return el("path", { d: `M${x0 + 12},${y - 10}C${x0 + 90},${y - 14} ${x2 - 40},${y - 13} ${x2 - 6},${y - 7}C${x2 + 6},${y - 1} ${x2 + 1},${y + 10} ${x2 - 26},${y + 11}C${x2 - 120},${y + 14} ${x0 + 60},${y + 13} ${x0 + 8},${y + 10}C${x0 - 6},${y + 7} ${x0 - 5},${y - 8} ${x0 + 24},${y - 12}`, fill: "none", stroke: hand, "stroke-width": 1.7, "stroke-linecap": "round" }) + badge(px + 15, y, k + 1); }),
  ].join("");
  // The headline, cut out of a newspaper, over two columns of print.
  const clipping = (x: number, y: number, w: number) => {
    const t = para(x + 12, y + 25, L.news, w - 20, { size: TYPE.label, cls: "fig-t-strong", lh: 19 }), y2 = y + 25 + t.h - 6, h = y2 - y + 50, cw = (w - 36) / 2;
    const d = `M${x},${y + 3}L${x + w * 0.4},${y}L${x + w},${y + 4}L${x + w - 3},${y + h * 0.6}L${x + w},${y + h}L${x + w * 0.55},${y + h - 4}L${x + 2},${y + h}Z`;
    return { h, svg: el("path", { d, transform: "translate(2 3)", fill: C.ink, "fill-opacity": 0.09 }) + el("path", { d, fill: C.paper, stroke: C.ink3, "stroke-width": 1 }) + t.svg + el("line", { x1: x + 12, x2: x + w - 12, y1: y2, y2, stroke: C.ink2 }) +
      [0, 1].map((k) => [0, 1, 2, 3].map((r) => rect(x + 12 + k * (cw + 12), y2 + 8 + r * 8, r === 3 ? cw * 0.6 : cw, 3, { fill: C.ink3, "fill-opacity": 0.3 })).join("")).join("") };
  };
  const notes = [L.n1, L.n2, L.n3];
  if (narrow) {
    let y = py + ph + 26;
    const list = notes.map((s, i) => { const p = para(px + 30, y, s, pw - 34, { size: TYPE.body, lh: 17 }), out = badge(px + 15, y - 4, i + 1) + p.svg; y += p.h + 9; return out; });
    const f = clipping(px + 30, y - 8, pw - 60);
    return svg(W, y + f.h + 12, `${L.s} ${L.note}`, top.svg, table(desk, W, y + f.h + 6 - desk), paper, ...list, f.svg);
  }
  const nx = px + pw + 46, nw = W - nx - 14, end = py + ph, f = clipping(nx, 0, nw), fy = end - f.h + 6, sheetEnd = Math.max(end, fy + f.h) + m;
  const at = [yy(0) - 26, yy(4) - 12], side = [0, 1].map((k) => { const p = para(nx + 26, at[k] + 4, notes[k], nw - 26, { size: TYPE.body, lh: 17 }); return badge(nx + 9, at[k], k + 1) + p.svg + el("path", { d: `M${px + pw - 8},${yy(marks[k]) - 6}C${px + pw + 18},${yy(marks[k]) - 8} ${nx - 22},${at[k] + 6} ${nx - 4},${at[k] + 2}`, fill: "none", stroke: hand, "stroke-width": 1.2 }); });
  return svg(W, sheetEnd + 4, `${L.s} ${L.note}`, top.svg, table(desk, W, sheetEnd - desk), paper, ...side, clipping(nx, fy, nw).svg,
    el("path", { d: `M${px + pw - 8},${yy(9) - 5}C${px + pw + 14},${yy(9) - 6} ${nx - 20},${fy + 40} ${nx - 3},${fy + 38}`, fill: "none", stroke: hand, "stroke-width": 1.2 }));
}
export default defineFigure({ name: "prospectus-page", title: { en: "Three lines of the income statement", zh: "利润表上要停下来看的三行" }, labels, params: {}, render: (st, lang) => render(st.w, lang), describe: (_st, lang) => `${labels[lang].s} ${labels[lang].note}` });
