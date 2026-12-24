// The reader's own unit economics: what a new customer has brought in, month by month,
// against what it cost to find. The curve flattens as customers leave.
import { defineFigure, type Lang, type State } from "bookkit/figures/types.ts";
import { el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { curve, dots, frame, frameAxes } from "bookkit/figures/lib/plot.ts";
import { grid } from "bookkit/figures/lib/scale.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { euro, fill, one, pct1 } from "./lib/money.ts";
import { breakEven, breakEvenWithChurn, criticalChurn, lifetimeValue, payback } from "../sim/company.ts";

type P = { price: number; variable: number; churn: number; k: number; fixed: number };
const labels = {
  zh: {
    x: "获得客户后的月数", y: "平均每个客户的累计毛利（欧）", cost: "获客成本", limit: "生命周期价值",
    loss: "单价不高于变动成本，每多一个客户就多亏一笔钱。",
    ok: "单客每月毛利 {m} 欧，生命周期价值 {v} 欧，是获客成本的 {r} 倍，计入流失后 {n} 个月收回。", no: "单客每月毛利 {m} 欧，生命周期价值 {v} 欧，是获客成本的 {r} 倍，收不回获客成本。",
    more: "临界流失率 {c}。保本客户数 {b}，计入补回流失客户的费用后是 {bc}。", never: "不存在",
  },
  en: {
    x: "months since the customer was won", y: "gross margin so far per customer (€)", cost: "cost of a new customer", limit: "lifetime value",
    loss: "The price does not cover the variable cost: every further customer adds to the loss.",
    ok: "A customer brings {m} euros of gross margin a month and {v} euros over its lifetime, {r} times what it cost to find; with churn counted, the cost is back after {n} months.", no: "A customer brings {m} euros of gross margin a month and {v} euros over its lifetime, {r} times what it cost to find: the cost never comes back.",
    more: "Critical churn {c}. Break-even at {b} customers, or {bc} once the cost of replacing those who leave is counted.", never: "no number of",
  },
};
const say2 = (p: P, lang: Lang): string[] => {
  const L = labels[lang], m = p.price - p.variable;
  if (m <= 0) return [L.loss];
  const v = lifetimeValue(m, p.churn), n = payback(m, p.k, p.churn), bc = breakEvenWithChurn(p.fixed * 1000, m, p.k, p.churn);
  return [fill(v > p.k ? L.ok : L.no, { m: euro(m), v: euro(v), r: one(v / p.k), n: one(n) }),
    fill(L.more, { c: pct1(criticalChurn(m, p.k)), b: euro(breakEven(p.fixed * 1000, m)), bc: Number.isFinite(bc) ? euro(bc) : L.never })];
};
function render(st: State<P>, lang: Lang): string {
  const W = st.w, L = labels[lang], p = st.p, m = Math.max(0, p.price - p.variable), lines = say2(p, lang), top = say(lines, W);
  const value = (t: number) => (m * (1 - (1 - p.churn) ** t)) / p.churn;
  const hi = Math.max(p.k, value(36)) * 1.15;
  const f = frame({ w: W, top: top.bottom + 16, height: W < 480 ? 210 : 240, yDomain: [0, hi], xDomain: [0, 36], xTitle: L.x, yTitle: L.y, yFormat: euro });
  const xs = grid(0, 36, 100), n = m > 0 ? payback(m, p.k, p.churn) : Infinity;
  return svg(W, f.bottom + 44, lines.join(" "), top.svg,
    frameAxes(f, { xTitle: L.x, yTitle: L.y, yFormat: euro }),
    el("line", { x1: f.left, x2: f.right, y1: f.y(p.k), y2: f.y(p.k), stroke: R.loss, "stroke-width": 2, "stroke-dasharray": "5 4" }),
    text(f.right - 4, f.y(p.k) - 7, L.cost, { "text-anchor": "end", "font-size": TYPE.small, fill: R.loss, class: "fig-t-halo" }),
    curve(f, xs, xs.map(value), { stroke: R.gain, "stroke-width": 2.4 }),
    n <= 36 ? dots(f, [[n, p.k]], { fill: C.ink, r: 5 }) : "");
}
export default defineFigure({
  name: "unit-calculator",
  title: { en: "What one customer brings in, and when", zh: "一个客户带来多少，什么时候收回" },
  labels,
  params: {
    price: { kind: "range", label: { en: "Price a month (€)", zh: "每月单价（欧）" }, min: 5, max: 500, default: 100, step: 5 },
    variable: { kind: "range", label: { en: "Variable cost a month (€)", zh: "每月变动成本（欧）" }, min: 0, max: 300, default: 30, step: 5 },
    churn: { kind: "range", label: { en: "Monthly churn", zh: "月流失率" }, min: 0.005, max: 0.2, default: 0.05, step: 0.005, percent: true },
    k: { kind: "range", label: { en: "Cost of a new customer (€)", zh: "获客成本（欧）" }, min: 20, max: 3000, default: 560, step: 20 },
    fixed: { kind: "range", label: { en: "Fixed cost a month (€ thousand)", zh: "每月固定成本（千欧）" }, min: 1, max: 100, default: 20, step: 1 },
  },
  render: (st, lang) => render(st as State<P>, lang),
  describe: (st, lang) => say2((st as State<P>).p, lang).join(" "),
});
