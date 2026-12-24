// Principle 3: two kinds of customers behind one average. What each has brought in, month
// by month, against what a new customer costs.
import { defineFigure, type Lang, type State } from "bookkit/figures/types.ts";
import { el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { curve, frame, frameAxes, legend } from "bookkit/figures/lib/plot.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { euro, fill, one } from "./lib/money.ts";
import { acquisitionCost, lifetimeValue, margin } from "../sim/company.ts";
import { paybackMixed, soFar, soFarMixed, valueMixed } from "../sim/value.ts";

type P = { share: number; quick: number; slow: number };
const labels = {
  zh: {
    x: "获得客户后的月数", y: "平均每个客户的累计毛利（欧）", quick: "甲类", slow: "乙类", all: "合在一起", cost: "获客成本 560 欧",
    first: "平均每个客户的生命周期价值是 {v} 欧，甲类 {a} 欧，乙类 {b} 欧。", back: "合在一起，第 {n} 个月收回 560 欧。", never: "合在一起，收不回 560 欧。", loses: "甲类始终收不回。", wins: "甲类也能收回。",
  },
  en: {
    x: "months since the customer was won", y: "gross margin so far per customer (€)", quick: "kind A", slow: "kind B", all: "together", cost: "cost: 560 euros",
    first: "The average customer is worth {v} euros over its lifetime: {a} euros for kind A, {b} euros for kind B.", back: "Together they return the 560 euros in month {n}.", never: "Together they never return the 560 euros.", loses: "Kind A never does.", wins: "Kind A returns them too.",
  },
};
const m = margin(), k = acquisitionCost(), MONTHS = 36;
const sentences = (p: P, lang: Lang): string[] => {
  const L = labels[lang], n = paybackMixed(m, p, k), sp = lang === "zh" ? "" : " ";
  return [fill(L.first, { v: euro(valueMixed(m, p)), a: euro(lifetimeValue(m, p.quick)), b: euro(lifetimeValue(m, p.slow)) }),
    (Number.isFinite(n) ? fill(L.back, { n: one(n) }) : L.never) + sp + (lifetimeValue(m, p.quick) > k ? L.wins : L.loses)];
};
function render(st: State<P>, lang: Lang): string {
  const W = st.w, L = labels[lang], p = st.p, lines = sentences(p, lang), top = say(lines, W);
  const key = legend(4, top.bottom + 14, W - 8, [
    { kind: "line", color: R.gain, label: L.slow }, { kind: "dash", color: C.ink, label: L.all }, { kind: "line", color: R.other, label: L.quick }]);
  const hi = Math.max(k, soFar(m, p.slow, MONTHS), soFar(m, p.quick, MONTHS)) * 1.08;
  const f = frame({ w: W, top: top.bottom + key.height + 20, height: W < 480 ? 210 : 240, yDomain: [0, hi], xDomain: [0, MONTHS], xTitle: L.x, yTitle: L.y, yFormat: euro });
  const xs = Array.from({ length: MONTHS + 1 }, (_v, i) => i);
  return svg(W, f.bottom + 44, lines.join(" "), top.svg, key.svg,
    frameAxes(f, { xTitle: L.x, yTitle: L.y, yFormat: euro }),
    el("line", { x1: f.left, x2: f.right, y1: f.y(k), y2: f.y(k), stroke: R.loss, "stroke-width": 1.8, "stroke-dasharray": "2 4" }),
    curve(f, xs, xs.map((t) => soFar(m, p.quick, t)), { stroke: R.other, "stroke-width": 2.4 }),
    curve(f, xs, xs.map((t) => soFar(m, p.slow, t)), { stroke: R.gain, "stroke-width": 2.4 }),
    curve(f, xs, xs.map((t) => soFarMixed(m, p, t)), { stroke: C.ink, "stroke-width": 2, "stroke-dasharray": "5 4" }),
    text(f.right - 4, f.y(k) - 7, L.cost, { "text-anchor": "end", "font-size": TYPE.small, fill: R.loss, class: "fig-t-halo" }));
}
export default defineFigure({
  name: "two-kinds",
  title: { en: "Two kinds of customers behind one average", zh: "一个平均数背后的两类客户" },
  labels,
  params: {
    share: { kind: "range", label: { en: "Kind A among new customers", zh: "甲类占新客户" }, min: 0, max: 0.95, default: 0.6, step: 0.05, percent: true },
    quick: { kind: "range", label: { en: "Monthly churn of kind A", zh: "甲类的月流失率" }, min: 0.05, max: 0.3, default: 0.15, step: 0.01, percent: true },
    slow: { kind: "range", label: { en: "Monthly churn of kind B", zh: "乙类的月流失率" }, min: 0.01, max: 0.1, default: 0.025, step: 0.005, percent: true },
  },
  render: (st, lang) => render(st as State<P>, lang),
  describe: (st, lang) => sentences((st as State<P>).p, lang).join(" "),
});
