// Principle 3: each further 5,600 euros finds fewer customers. A box is one such amount,
// as wide as the customers it finds and as high as each of them costs, against what a
// customer is worth.
import { defineFigure, type Lang, type State } from "bookkit/figures/types.ts";
import { el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { frame, frameAxes } from "bookkit/figures/lib/plot.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { euro, fill, pct1 } from "./lib/money.ts";
import { lifetimeValue, margin } from "../sim/company.ts";
import { STEP, steps } from "../sim/value.ts";

type P = { churn: number };
const labels = {
  zh: {
    x: "每月新客户数", y: "每个新客户花的钱（欧）", value: "生命周期价值 {v} 欧",
    first: "月流失率 {c}，一个客户带来 {v} 欧。", none: "连最便宜的 10 个客户也不值得。", some: "每月花到 {s} 欧，获得 {n} 个客户，再多花不会多赚。", even: "第 {i} 个方块正好不赚不亏。", all: "四个方块都值得。",
  },
  en: {
    x: "new customers a month", y: "cost of each new customer (€)", value: "lifetime value {v} euros",
    first: "At {c} monthly churn a customer brings in {v} euros.", none: "Even the ten cheapest customers cost more than that.", some: "It pays to spend up to {s} euros a month, for {n} customers; spending more adds no gain.", even: "Box {i} neither gains nor loses.", all: "All four boxes pay.",
  },
};
const sentences = (p: P, lang: Lang): string[] => {
  const L = labels[lang], v = lifetimeValue(margin(), p.churn), all = steps();
  const good = all.filter((s) => s.last < v - 0.5), even = all.findIndex((s) => Math.abs(s.last - v) <= 0.5), end = good[good.length - 1];
  const out = [fill(L.first, { c: pct1(p.churn), v: euro(v) })];
  if (!end) out.push(L.none);
  else if (good.length === all.length) out.push(L.all);
  else out.push(fill(L.some, { s: euro(end.spend), n: end.customers }) + (even >= 0 ? (lang === "zh" ? "" : " ") + fill(L.even, { i: even + 1 }) : ""));
  return out;
};
function render(st: State<P>, lang: Lang): string {
  const W = st.w, L = labels[lang], v = lifetimeValue(margin(), st.p.churn), all = steps(), lines = sentences(st.p, lang), top = say(lines, W);
  const f = frame({ w: W, top: top.bottom + 18, height: W < 480 ? 220 : 250, yDomain: [0, 2600], xDomain: [0, 24], xTitle: L.x, yTitle: L.y, yFormat: euro });
  const y = f.y(Math.min(2600, v));
  return svg(W, f.bottom + 44, lines.join(" "), top.svg,
    frameAxes(f, { xTitle: L.x, yTitle: L.y, yFormat: euro }),
    ...all.map((s) => {
      const x0 = f.x(s.customers - STEP / s.last), x1 = f.x(s.customers), h = f.y(s.last), pays = s.last <= v + 0.5, c = pays ? R.gain : R.loss;
      return el("rect", { x: x0 + 1, y: h, width: x1 - x0 - 2, height: f.y(0) - h, fill: c, "fill-opacity": 0.22, stroke: c, "stroke-width": 1.4 }) +
        text((x0 + x1) / 2, h - 6, euro(s.last), { "text-anchor": "middle", "font-size": TYPE.small, class: "fig-t-halo" });
    }),
    el("line", { x1: f.left, x2: f.right, y1: y, y2: y, stroke: C.ink, "stroke-width": 1.8, "stroke-dasharray": "5 4" }),
    text(f.left + 6, y - 7, fill(L.value, { v: euro(v) }), { "font-size": TYPE.small, class: "fig-t-halo" }));
}
export default defineFigure({
  name: "last-customer",
  title: { en: "What the last customers cost", zh: "最后增加的客户花多少钱" },
  labels,
  params: {
    churn: { kind: "range", label: { en: "Monthly churn", zh: "月流失率" }, min: 0.03, max: 0.15, default: 0.05, step: 0.005, percent: true },
  },
  render: (st, lang) => render(st as State<P>, lang),
  describe: (st, lang) => sentences((st as State<P>).p, lang).join(" "),
});
