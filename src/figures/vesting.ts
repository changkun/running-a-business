// Practice 22: the shares each of three partners keeps by the month of leaving.
import { defineFigure, type Lang, type State } from "bookkit/figures/types.ts";
import { el, svg } from "bookkit/figures/lib/svg.ts";
import { C } from "bookkit/figures/lib/theme.ts";
import { curve, dots, frame, frameAxes, legend } from "bookkit/figures/lib/plot.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { euro, fill } from "./lib/money.ts";
import { HOLDERS, TERMS, kept } from "../sim/vesting.ts";

type P = { month: number; months: number; threshold: number };
const labels = {
  zh: {
    x: "离开的月份", y: "保留的股份", a: "甲", b: "乙", c: "丙",
    first: "第 {m} 个月底离开：甲保留 {a} 股，乙保留 {b} 股，丙保留 {c} 股。", back: "甲退回 {a} 股，乙退回 {b} 股。", none: "没有股份要退回。",
  },
  en: {
    x: "month of leaving", y: "shares kept", a: "A", b: "B", c: "C",
    first: "Leaving at the end of month {m}, A keeps {a} shares, B keeps {b} and C keeps {c}.", back: "A gives back {a} shares, B gives back {b}.", none: "No shares have to be given back.",
  },
};
const color = { a: R.cash, b: R.other, c: C.ink2 };
const sentences = (p: P, lang: Lang): string[] => {
  const L = labels[lang], [a, b, c] = HOLDERS.map((h) => kept(h, p.month, p));
  const back = HOLDERS.map((h, i) => h.full - [a, b, c][i]);
  return [fill(L.first, { m: p.month, a: euro(a), b: euro(b), c: euro(c) }), back[0] + back[1] > 0 ? fill(L.back, { a: euro(back[0]), b: euro(back[1]) }) : L.none];
};
function render(st: State<P>, lang: Lang): string {
  const W = st.w, L = labels[lang], p = st.p, lines = sentences(p, lang), top = say(lines, W);
  const key = legend(4, top.bottom + 14, W - 8, HOLDERS.map((h) => ({ kind: h.id === "c" ? "dash" as const : "line" as const, color: color[h.id], label: L[h.id] })));
  const f = frame({ w: W, top: top.bottom + key.height + 20, height: W < 480 ? 210 : 240, yDomain: [0, 6000], xDomain: [0, 60], xTitle: L.x, yTitle: L.y, yFormat: euro });
  const xs = Array.from({ length: 61 }, (_v, i) => i).flatMap((t) => (t === p.threshold ? [t, t] : [t]));
  const at = (h: typeof HOLDERS[number]) => { let seen = false; return xs.map((t) => { if (t === p.threshold && !seen) { seen = true; return h.atOnce; } return kept(h, t, p); }); };
  return svg(W, f.bottom + 44, lines.join(" "), top.svg, key.svg,
    frameAxes(f, { xTitle: L.x, yTitle: L.y, yFormat: euro }),
    el("line", { x1: f.x(p.month), x2: f.x(p.month), y1: f.y(0), y2: f.y(6000), stroke: C.ink3, "stroke-width": 1, "stroke-dasharray": "3 4" }),
    ...HOLDERS.map((h) => curve(f, xs, at(h), { stroke: color[h.id], "stroke-width": 2.4, ...(h.id === "c" ? { "stroke-dasharray": "5 4" } : {}) })),
    ...HOLDERS.map((h) => dots(f, [[p.month, kept(h, p.month, p)]], { fill: color[h.id], r: 5 })));
}
export default defineFigure({
  name: "vesting",
  title: { en: "Shares kept by the month of leaving", zh: "在不同月份离开，各保留多少股份" },
  labels,
  params: {
    month: { kind: "range", label: { en: "Leaves at the end of month", zh: "在第几个月底离开" }, min: 0, max: 60, default: 30, step: 1 },
    months: { kind: "range", label: { en: "Vesting takes (months)", zh: "归属用几个月" }, min: 24, max: 60, default: TERMS.months, step: 12 },
    threshold: { kind: "range", label: { en: "Threshold (months)", zh: "门槛（月）" }, min: 0, max: 24, default: TERMS.threshold, step: 6 },
  },
  render: (st, lang) => render(st as State<P>, lang),
  describe: (st, lang) => sentences((st as State<P>).p, lang).join(" "),
});
