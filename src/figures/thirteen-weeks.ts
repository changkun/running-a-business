// Thirteen weeks of cash for the software company: the plan, a bad case the reader sets, and
// an immediate stop to finding new customers.
import { defineFigure, type Lang, type State } from "bookkit/figures/types.ts";
import { el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { curve, frame, frameAxes, legend } from "bookkit/figures/lib/plot.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { euro, fill, thousands } from "./lib/money.ts";
import { thirteenWeeks } from "../sim/cash.ts";

type P = { cash: number; churn: number; arrive: number; late: number; floor: number };
const labels = {
  zh: { x: "周", y: "周末现金（千欧）", base: "基准", bad: "不利情况", stop: "立即停止获客", floor: "最低线", pay: "发工资", s: "第 13 周末，基准剩 {a} 欧，不利情况剩 {b} 欧，相差 {d} 欧。", low: "不利情况在第 {w} 周低于最低线。", fine: "三种情况在 13 周内都高于最低线。" },
  en: { x: "week", y: "cash at week’s end (€ thousand)", base: "plan", bad: "bad case", stop: "stop acquiring now", floor: "floor", pay: "payday", s: "At the end of week 13 the plan leaves {a} euros, the bad case {b} euros, {d} euros less.", low: "The bad case falls below the floor in week {w}.", fine: "All three stay above the floor for the 13 weeks." },
};
const cases = (p: P) => { const cash = p.cash * 1000, of = (o: object) => [cash, ...thirteenWeeks({ cash, ...o }).map((w) => w.cash)]; return { base: of({}), bad: of({ churn: p.churn, arrive: p.arrive, late: p.late }), stop: of({ perMonth: 0 }) }; };
const lines = (p: P, lang: Lang) => {
  const L = labels[lang], c = cases(p), w = c.bad.findIndex((v) => v < p.floor * 1000), others = [...c.base, ...c.stop].some((v) => v < p.floor * 1000);
  return [fill(L.s, { a: euro(c.base[13]), b: euro(c.bad[13]), d: euro(Math.round(c.base[13]) - Math.round(c.bad[13])) }), w >= 0 ? fill(L.low, { w }) : others ? "" : L.fine];
};
function render(st: State<P>, lang: Lang): string {
  const W = st.w, L = labels[lang], p = st.p, c = cases(p), say2 = lines(p, lang), top = say(say2, W), xs = c.base.map((_v, i) => i);
  const key = legend(4, top.bottom + 14, W - 8, [{ kind: "line", color: R.cash, label: L.base }, { kind: "line", color: R.loss, label: L.bad }, { kind: "dash", color: R.gain, label: L.stop }]);
  const all = [...c.base, ...c.bad, ...c.stop], lo = Math.min(0, Math.floor(Math.min(...all) / 20_000) * 20_000), hi = Math.ceil(Math.max(...all) / 20_000) * 20_000;
  const f = frame({ w: W, top: top.bottom + key.height + 32, height: W < 480 ? 220 : 260, yDomain: [lo, hi], xDomain: [0, 13], xTitle: L.x, yTitle: L.y, yFormat: thousands });
  const y0 = f.y(p.floor * 1000);
  return svg(W, f.bottom + 44, say2.join(" "), top.svg, key.svg, frameAxes(f, { xTitle: L.x, yTitle: L.y, yFormat: thousands }),
    ...[4, 8, 13].map((w) => el("line", { x1: f.x(w), x2: f.x(w), y1: f.top, y2: f.bottom, stroke: C.ink3, "stroke-dasharray": "2 4" }) + text(f.x(w), f.top - 6, L.pay, { "text-anchor": w === 13 ? "end" : "middle", "font-size": TYPE.small, class: "fig-t-muted" })),
    el("line", { x1: f.left, x2: f.right, y1: y0, y2: y0, stroke: C.ink, "stroke-width": 1.4 }), text(f.left + 6, y0 - 6, L.floor, { "font-size": TYPE.small, class: "fig-t-halo" }),
    curve(f, xs, c.stop, { stroke: R.gain, "stroke-width": 2.2, "stroke-dasharray": "5 4" }), curve(f, xs, c.bad, { stroke: R.loss, "stroke-width": 2.2 }), curve(f, xs, c.base, { stroke: R.cash, "stroke-width": 2.4 }));
}
export default defineFigure({
  name: "thirteen-weeks",
  title: { en: "Cash over thirteen weeks", zh: "未来 13 周的现金" },
  labels,
  params: {
    cash: { kind: "range", label: { en: "Starting cash (€ thousand)", zh: "起始现金（千欧）" }, min: 60, max: 300, default: 130, step: 10 },
    churn: { kind: "range", label: { en: "Bad case: monthly churn", zh: "不利情况的月流失率" }, min: 0.05, max: 0.3, default: 0.113, step: 0.001, percent: true },
    arrive: { kind: "range", label: { en: "Bad case: new customers who come", zh: "不利情况下来的新客户" }, min: 0, max: 1, default: 0.5, step: 0.05, percent: true },
    late: { kind: "range", label: { en: "Bad case: receipts four weeks late", zh: "不利情况下晚到 4 周的收款" }, min: 0, max: 1, default: 0.2, step: 0.05, percent: true },
    floor: { kind: "range", label: { en: "Floor (€ thousand)", zh: "最低线（千欧）" }, min: 0, max: 100, default: 40, step: 5 },
  },
  render: (st, lang) => render(st as State<P>, lang),
  describe: (st, lang) => lines((st as State<P>).p, lang).filter(Boolean).join(" "),
});
