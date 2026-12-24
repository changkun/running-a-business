// One month's income statement of the software company as steps: revenue, less each cost,
// down to the net result. Subtotals stand on the zero line.
import { defineFigure, type Lang, type State } from "bookkit/figures/types.ts";
import { el, labelWidth, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { linear } from "bookkit/figures/lib/scale.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { euro, fill } from "./lib/money.ts";
import { COMPANY } from "../sim/company.ts";

type P = { customers: number; price: number; research: number; sales: number };
const ADMIN = 8000, INTEREST = 200;
const labels = {
  zh: { revenue: "收入", cost: "营业成本", gross: "毛利", research: "研发", sales: "销售与市场", admin: "管理费用", operating: "经营利润", interest: "利息收入", net: "净利润", s: "毛利 {g} 欧，经营{w} {o} 欧，净{w2} {n} 欧。", profit: "利润", loss: "亏损" },
  en: { revenue: "Revenue", cost: "Cost of sales", gross: "Gross margin", research: "R&D", sales: "Sales and marketing", admin: "Administration", operating: "Operating profit", interest: "Interest income", net: "Net profit", s: "Gross margin {g} euros, operating {w} {o} euros, net {w2} {n} euros.", profit: "profit", loss: "loss" },
};
const sums = (p: P) => { const revenue = p.customers * p.price, cost = p.customers * COMPANY.variable, gross = revenue - cost, operating = gross - p.research * 1000 - p.sales - ADMIN; return { revenue, cost, gross, operating, net: operating + INTEREST }; };
const sentence = (p: P, lang: Lang) => { const L = labels[lang], q = sums(p), word = (v: number) => (v < 0 ? L.loss : L.profit); return fill(L.s, { g: euro(q.gross), w: word(q.operating), o: euro(Math.abs(q.operating)), w2: word(q.net), n: euro(Math.abs(q.net)) }); };
function render(st: State<P>, lang: Lang): string {
  const W = st.w, L = labels[lang], p = st.p, q = sums(p), top = say([sentence(p, lang)], W), a = q.gross - p.research * 1000, b = a - p.sales;
  const rows = [
    { t: L.revenue, from: 0, to: q.revenue, sum: true }, { t: L.cost, from: q.revenue, to: q.gross }, { t: L.gross, from: 0, to: q.gross, sum: true },
    { t: L.research, from: q.gross, to: a }, { t: L.sales, from: a, to: b }, { t: L.admin, from: b, to: q.operating }, { t: L.operating, from: 0, to: q.operating, sum: true },
    { t: L.interest, from: q.operating, to: q.net }, { t: L.net, from: 0, to: q.net, sum: true }];
  const left = Math.max(...rows.map((r) => labelWidth(r.t))) + 12, ends = rows.flatMap((r) => [r.from, r.to]), lo = Math.min(0, ...ends), hi = Math.max(0, ...ends), pad = 50;
  const x = linear([lo, hi], [left + (lo < 0 ? pad : 4), W - pad]), y0 = top.bottom + 14, step = 29, bar = 19;
  return svg(W, y0 + rows.length * step + 4, sentence(p, lang), top.svg,
    ...rows.map((r, i) => {
      const y = y0 + i * step, x1 = Math.min(x(r.from), x(r.to)), w = Math.max(1.5, Math.abs(x(r.to) - x(r.from))), down = r.to < r.from, v = r.to - r.from;
      const label = (v < 0 ? euro(v) : r.sum ? euro(v) : `+${euro(v)}`), tight = down && x1 >= x(0) && x1 - 5 - labelWidth(label) < x(0) + 4, side = down && !tight ? { x: x1 - 5, "text-anchor": "end" } : { x: x1 + w + 5, "text-anchor": "start" };
      return [text(left - 8, y + bar / 2 + 4, r.t, { "text-anchor": "end", "font-size": TYPE.body, class: r.sum ? "fig-t-strong" : "" }),
        el("rect", { x: x1, y, width: w, height: bar, rx: 2, fill: r.sum ? (r.to < 0 ? R.loss : R.cash) : down ? R.loss : R.gain, "fill-opacity": r.sum ? 0.95 : 0.45 }),
        text(side.x, y + bar / 2 + 4, label, { "text-anchor": side["text-anchor"], "font-size": TYPE.small, class: "fig-t-halo" }),
        i < rows.length - 1 ? el("line", { x1: x(r.to), x2: x(r.to), y1: y + bar, y2: y + step, stroke: C.ink3, "stroke-dasharray": "2 2" }) : ""].join("");
    }),
    el("line", { x1: x(0), x2: x(0), y1: y0 - 6, y2: y0 + rows.length * step, stroke: C.ink, "stroke-width": 1.4 }));
}
export default defineFigure({
  name: "income-waterfall",
  title: { en: "From revenue to net profit", zh: "从收入到净利润" },
  labels,
  params: {
    customers: { kind: "range", label: { en: "Customers", zh: "客户数" }, min: 0, max: 600, default: 100, step: 10 },
    price: { kind: "range", label: { en: "Price a month (€)", zh: "每月单价（欧）" }, min: 40, max: 200, default: 100, step: 5 },
    research: { kind: "range", label: { en: "R&D (€ thousand)", zh: "研发（千欧）" }, min: 0, max: 30, default: 12, step: 1 },
    sales: { kind: "range", label: { en: "Sales and marketing (€)", zh: "销售与市场（欧）" }, min: 0, max: 20000, default: 5600, step: 100 },
  },
  render: (st, lang) => render(st as State<P>, lang),
  describe: (st, lang) => sentence((st as State<P>).p, lang),
});
