// Practice 21: the last month in which the cash still covers an orderly closure.
import { defineFigure, type Lang, type State } from "bookkit/figures/types.ts";
import { el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { band, curve, dots, frame, frameAxes, legend } from "bookkit/figures/lib/plot.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { euro, fill, thousands } from "./lib/money.ts";

type P = { cash: number; loss: number; need: number };
const END = 12;
const labels = {
  zh: { x: "今后的月数", y: "千欧", cash: "现金", need: "有序关闭需要的钱", gap: "缺口", s: "最晚在 {m} 个月后开始关闭，还能付清一切。", late: "等到第 {w} 个月，会缺 {g} 欧。", now: "现在的钱已经不够有序关闭。", never: "12 个月内，现金都够有序关闭。" },
  en: { x: "months from now", y: "€ thousand", cash: "cash", need: "needed for an orderly closure", gap: "gap", s: "Closing can start up to {m} months from now and everything can still be paid.", late: "By month {w}, {g} euros would be missing.", now: "The cash is already too little for an orderly closure.", never: "The cash covers an orderly closure for all 12 months." },
};
export const last = (p: P) => (p.cash - p.need) / p.loss;
const wait = (m: number) => Math.min(END, Math.ceil(m) + 3);
const lines = (p: P, lang: Lang) => {
  const L = labels[lang], m = last(p);
  if (m < 0) return [L.now];
  if (m >= END) return [L.never];
  return [fill(L.s, { m: Math.floor(m * 100) / 100 }), fill(L.late, { w: wait(m), g: euro((p.need - p.cash + p.loss * wait(m)) * 1000) })];
};
function render(st: State<P>, lang: Lang): string {
  const W = st.w, L = labels[lang], p = st.p, s = lines(p, lang), top = say(s, W), m = last(p), cash = (x: number) => (p.cash - p.loss * x) * 1000, need = p.need * 1000;
  const key = legend(4, top.bottom + 14, W - 8, [{ kind: "line", color: R.cash, label: L.cash }, { kind: "dash", color: C.ink, label: L.need }, { kind: "band", color: R.loss, label: L.gap, opacity: 0.25 }]);
  const lo = Math.floor(Math.min(0, cash(END)) / 50_000) * 50_000, hi = Math.ceil(Math.max(cash(0), need) / 50_000) * 50_000;
  const f = frame({ w: W, top: top.bottom + key.height + 24, height: W < 480 ? 220 : 240, yDomain: [lo, hi], xDomain: [0, END], xTitle: L.x, yTitle: L.y, yFormat: thousands });
  const from = Math.max(0, m);
  return svg(W, f.bottom + 44, s.join(" "), top.svg, key.svg, frameAxes(f, { xTitle: L.x, yTitle: L.y, yFormat: thousands }),
    from < END ? el("g", { "fill-opacity": 0.2 }, band(f, [from, END], [cash(from), cash(END)], [need, need], R.loss)) : "",
    el("line", { x1: f.left, x2: f.right, y1: f.y(need), y2: f.y(need), stroke: C.ink, "stroke-width": 1.4, "stroke-dasharray": "5 4" }),
    lo < 0 ? el("line", { x1: f.left, x2: f.right, y1: f.y(0), y2: f.y(0), stroke: C.ink3 }) : "",
    curve(f, [0, END], [cash(0), cash(END)], { stroke: R.cash, "stroke-width": 2.4 }),
    m >= 0 && m < END ? el("line", { x1: f.x(m), x2: f.x(m), y1: f.y(need), y2: f.bottom, stroke: C.ink3, "stroke-dasharray": "3 4" }) + dots(f, [[m, need]], { fill: C.ink, r: 5 }) + text(f.x(m), f.y(need) - 10, Math.floor(m * 100) / 100, { "text-anchor": "middle", "font-size": TYPE.small, "font-weight": 600, class: "fig-t-halo" }) : "");
}
export default defineFigure({
  name: "exit-last-date",
  title: { en: "The last date for an orderly closure", zh: "最晚的关闭日期" },
  labels,
  params: {
    cash: { kind: "range", label: { en: "Cash today (€ thousand)", zh: "现在的现金（千欧）" }, min: 20, max: 500, default: 160, step: 5 },
    loss: { kind: "range", label: { en: "Loss a month (€ thousand)", zh: "每月亏损（千欧）" }, min: 1, max: 50, default: 10, step: 1 },
    need: { kind: "range", label: { en: "Needed to close (€ thousand)", zh: "有序关闭需要的钱（千欧）" }, min: 10, max: 400, default: 130.5, step: 0.5 },
  },
  render: (st, lang) => render(st as State<P>, lang),
  describe: (st, lang) => lines((st as State<P>).p, lang).join(" "),
});
