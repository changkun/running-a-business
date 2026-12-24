// A service company with the same profit margin at every speed: the month-end cash for three
// rates of growth when customers pay later, and for the fastest when they pay in advance.
import { defineFigure, type Lang, type State } from "bookkit/figures/types.ts";
import { el, svg } from "bookkit/figures/lib/svg.ts";
import { C } from "bookkit/figures/lib/theme.ts";
import { curve, dots, frame, frameAxes, legend } from "bookkit/figures/lib/plot.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { fill, thousands } from "./lib/money.ts";
import { growthCash } from "../sim/cash.ts";

type P = { growth: number; lag: number; margin: number };
const labels = {
  zh: { x: "月份", y: "月末现金（千欧）", g: "每月增长 {g}", pre: "每月增长 {g}，提前 1 个月收款", out: "每月增长 {g}、客户 {n} 个月后付款：现金在第 {m} 个月变成负数。", ok: "每月增长 {g}、客户 {n} 个月后付款：12 个月内现金没有用完。" },
  en: { x: "month", y: "cash at month end (€ thousand)", g: "growing {g} a month", pre: "growing {g}, paid 1 month ahead", out: "Growing {g} a month and paid after {n} months, the company is out of cash in month {m}.", ok: "Growing {g} a month and paid after {n} months, the company does not run out of cash in 12 months." },
};
const pct = (v: number) => `${Math.round(v * 1000) / 10}%`;
const sentence = (p: P, lang: Lang) => { const m = growthCash(p.growth, p.lag, p.margin).findIndex((v) => v < 0), L = labels[lang]; return fill(m < 0 ? L.ok : L.out, { g: pct(p.growth), n: p.lag, m }); };
function render(st: State<P>, lang: Lang): string {
  const W = st.w, L = labels[lang], p = st.p, s = sentence(p, lang), top = say([s], W);
  const rows = [{ g: 0, lag: p.lag, color: C.ink2, dash: "5 4" }, { g: p.growth / 2, lag: p.lag, color: R.third, dash: "" }, { g: p.growth, lag: p.lag, color: R.cash, dash: "" }, { g: p.growth, lag: -1, color: R.gain, dash: "2 3" }]
    .map((r) => ({ ...r, cash: growthCash(r.g, r.lag, p.margin), label: fill(r.lag < 0 ? L.pre : L.g, { g: pct(r.g) }) }));
  const key = legend(4, top.bottom + 14, W - 8, rows.map((r) => ({ kind: r.dash ? "dash" as const : "line" as const, color: r.color, label: r.label })));
  const all = rows.flatMap((r) => r.cash), lo = Math.floor(Math.min(0, ...all) / 50_000) * 50_000, hi = Math.ceil(Math.max(...all) / 50_000) * 50_000, xs = rows[0].cash.map((_v, i) => i);
  const f = frame({ w: W, top: top.bottom + key.height + 20, height: W < 480 ? 220 : 260, yDomain: [lo, hi], xDomain: [0, 12], xTitle: L.x, yTitle: L.y, yFormat: thousands });
  const out = rows[2].cash.findIndex((v) => v < 0);
  return svg(W, f.bottom + 44, s, top.svg, key.svg, frameAxes(f, { xTitle: L.x, yTitle: L.y, yFormat: thousands }),
    el("line", { x1: f.left, x2: f.right, y1: f.y(0), y2: f.y(0), stroke: C.ink, "stroke-width": 1.4 }),
    ...rows.map((r) => curve(f, xs, r.cash, { stroke: r.color, "stroke-width": 2.2, ...(r.dash ? { "stroke-dasharray": r.dash } : {}) })),
    out > 0 ? dots(f, [[out, rows[2].cash[out]]], { fill: R.cash, r: 5 }) : "");
}
export default defineFigure({
  name: "growth-terms",
  title: { en: "Growth, and when customers pay", zh: "增长速度和收款时间" },
  labels,
  params: {
    growth: { kind: "range", label: { en: "Growth a month", zh: "每月增长" }, min: 0.02, max: 0.2, default: 0.1, step: 0.01, percent: true },
    lag: { kind: "range", label: { en: "Customers pay after (months)", zh: "客户几个月后付款" }, min: 0, max: 4, default: 2, step: 1 },
    margin: { kind: "range", label: { en: "Profit margin", zh: "利润率" }, min: 0, max: 0.4, default: 0.05, step: 0.01, percent: true },
  },
  render: (st, lang) => render(st as State<P>, lang),
  describe: (st, lang) => sentence((st as State<P>).p, lang),
});
