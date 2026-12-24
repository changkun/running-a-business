// Transfer 4: what a change in sales does to the profit of three businesses, both as a
// percentage of today's revenue, so that companies of different size can be compared.
import { defineFigure, type Lang } from "bookkit/figures/types.ts";
import { el, svg } from "bookkit/figures/lib/svg.ts";
import { C } from "bookkit/figures/lib/theme.ts";
import { curve, dots, frame, frameAxes, legend } from "bookkit/figures/lib/plot.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";

export const FIRMS = [{ revenue: 69_160, margin: 65_520, fixed: 57_100 }, { revenue: 57_600, margin: 20_880, fixed: 18_500 }, { revenue: 116_736, margin: 55_296, fixed: 47_500 }];
const labels = {
  zh: { x: "销售数量变化（%）", y: "利润（现在收入的 %）", names: "服务公司|小店|小工厂", s: "三家公司的销售减少一成多，利润就没有了。", note: "服务公司每 1 欧收入留下得最多，所以利润变化最快。" },
  en: { x: "change in units sold (%)", y: "profit (% of today’s revenue)", names: "service firm|shop|small factory", s: "In all three, sales need to fall by little more than a tenth for the profit to be gone.", note: "The service firm keeps most of each euro of revenue, so its profit changes fastest." },
};
const color = [R.cash, R.other, R.gain];
const sign = (v: number) => `${v < 0 ? "−" : v > 0 ? "+" : ""}${Math.abs(v)}`;
function render(W: number, lang: Lang): string {
  const L = labels[lang], names = L.names.split("|"), top = say([L.s, L.note], W);
  const key = legend(4, top.bottom + 14, W - 8, names.map((label, i) => ({ kind: "line" as const, color: color[i], label })));
  const f = frame({ w: W, top: top.bottom + key.height + 20, height: W < 480 ? 220 : 250, yDomain: [-10, 35], xDomain: [-20, 20], xTitle: L.x, yTitle: L.y, xFormat: sign, yFormat: (v) => `${v < 0 ? "−" : ""}${Math.abs(v)}` });
  const of = (q: (typeof FIRMS)[0], x: number) => ((q.margin * (1 + x / 100) - q.fixed) / q.revenue) * 100;
  return svg(W, f.bottom + 44, `${L.s} ${L.note}`, top.svg, key.svg, frameAxes(f, { xTitle: L.x, yTitle: L.y, xFormat: sign, yFormat: (v) => `${v < 0 ? "−" : ""}${Math.abs(v)}` }),
    el("line", { x1: f.left, x2: f.right, y1: f.y(0), y2: f.y(0), stroke: C.ink, "stroke-width": 1.4 }), el("line", { x1: f.x(0), x2: f.x(0), y1: f.top, y2: f.bottom, stroke: C.ink3, "stroke-dasharray": "3 4" }),
    ...FIRMS.map((q, i) => curve(f, [-20, 20], [of(q, -20), of(q, 20)], { stroke: color[i], "stroke-width": 2.4 })),
    ...FIRMS.map((q, i) => dots(f, [[(q.fixed / q.margin - 1) * 100, 0]], { fill: color[i], r: 5 })));
}
export default defineFigure({ name: "industry-profit", title: { en: "Sales and profit in three industries", zh: "三种行业的销售和利润" }, labels, params: {}, render: (st, lang) => render(st.w, lang), describe: (_st, lang) => `${labels[lang].s} ${labels[lang].note}` });
