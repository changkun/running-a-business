// Case 1: the month-end cash of four plans over twelve months, with the starting cash,
// the churn and the cost of a new customer to change.
import { defineFigure, type Lang, type State } from "bookkit/figures/types.ts";
import { el, svg } from "bookkit/figures/lib/svg.ts";
import { C } from "bookkit/figures/lib/theme.ts";
import { curve, dots, frame, frameAxes, legend } from "bookkit/figures/lib/plot.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { fill, thousands } from "./lib/money.ts";
import { COMPANY, PLANS, run } from "../sim/company.ts";

type P = { cash: number; churn: number; k: number };
const labels = {
  zh: { x: "月份", y: "月末现金（千欧）", stop: "停止获客", acquire: "每月获客 20 个", price: "获客并涨价", hire: "获客、涨价并招聘", out: "现金首次为负：{list}。", never: "四种做法在 12 个月内都没有用完现金。", item: "{name}第 {m} 个月", none: "{name}不会", sep: "，" },
  en: { x: "month", y: "cash at month end (€ thousand)", stop: "stop acquiring", acquire: "20 new customers a month", price: "acquire and raise the price", hire: "acquire, raise the price and hire", out: "Cash first falls below zero: {list}.", never: "None of the four plans runs out of cash within 12 months.", item: "{name}, month {m}", none: "{name}, never", sep: "; " },
};
const color: Record<string, string> = { stop: C.ink2, acquire: R.cash, price: R.gain, hire: R.other };
const paths = (p: P) => PLANS.map((plan) => ({ id: plan.id, months: run(plan, 12, { ...COMPANY, cash: p.cash * 1000, churn: p.churn, acquisition: p.k * COMPANY.newCustomers }) }));
const sentence = (p: P, lang: Lang) => {
  const L = labels[lang], all = paths(p).map((q) => ({ id: q.id as "stop", m: q.months.find((m) => m.cash < 0)?.month }));
  if (all.every((a) => a.m === undefined)) return L.never;
  return fill(L.out, { list: all.map((a) => (a.m === undefined ? fill(L.none, { name: L[a.id] }) : fill(L.item, { name: L[a.id], m: a.m }))).join(L.sep) });
};
function render(st: State<P>, lang: Lang): string {
  const W = st.w, L = labels[lang], all = paths(st.p), top = say([sentence(st.p, lang)], W);
  const key = legend(4, top.bottom + 14, W - 8, all.map((q) => ({ kind: q.id === "stop" ? "dash" as const : "line" as const, color: color[q.id], label: L[q.id as "stop"] })));
  const values = all.flatMap((q) => q.months.map((m) => m.cash)).concat(st.p.cash * 1000);
  const lo = Math.floor(Math.min(0, ...values) / 50_000) * 50_000, hi = Math.ceil(Math.max(...values) / 50_000) * 50_000;
  const f = frame({ w: W, top: top.bottom + key.height + 20, height: W < 480 ? 220 : 260, yDomain: [lo, hi], xDomain: [0, 12], xTitle: L.x, yTitle: L.y, yFormat: thousands });
  return svg(W, f.bottom + 44, sentence(st.p, lang), top.svg, key.svg,
    frameAxes(f, { xTitle: L.x, yTitle: L.y, yFormat: thousands }),
    el("line", { x1: f.left, x2: f.right, y1: f.y(0), y2: f.y(0), stroke: C.ink, "stroke-width": 1.4 }),
    ...all.map((q) => curve(f, [0, ...q.months.map((m) => m.month)], [st.p.cash * 1000, ...q.months.map((m) => m.cash)], { stroke: color[q.id], "stroke-width": 2.2, ...(q.id === "stop" ? { "stroke-dasharray": "5 4" } : {}) })),
    ...all.map((q) => { const m = q.months.find((x) => x.cash < 0); return m ? dots(f, [[m.month, m.cash]], { fill: color[q.id], r: 5 }) : ""; }));
}
export default defineFigure({
  name: "cash-paths",
  title: { en: "Four plans, one stock of cash", zh: "四种做法的现金" },
  labels,
  params: {
    cash: { kind: "range", label: { en: "Starting cash (€ thousand)", zh: "起始现金（千欧）" }, min: 50, max: 400, default: 130, step: 10 },
    churn: { kind: "range", label: { en: "Monthly churn", zh: "月流失率" }, min: 0.01, max: 0.15, default: 0.05, step: 0.005, percent: true },
    k: { kind: "range", label: { en: "Cost of a new customer (€)", zh: "获客成本（欧）" }, min: 200, max: 1200, default: 560, step: 20 },
  },
  render: (st, lang) => render(st as State<P>, lang),
  describe: (st, lang) => sentence((st as State<P>).p, lang),
});
