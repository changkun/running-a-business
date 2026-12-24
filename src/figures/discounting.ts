// What 100 euros received later is worth today, at three yearly rates of return.
import { defineFigure, type Lang, type State } from "bookkit/figures/types.ts";
import { svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { curve, dots, frame, frameAxes, legend } from "bookkit/figures/lib/plot.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { fill, one } from "./lib/money.ts";

type P = { years: number; a: number; b: number; c: number };
const labels = {
  zh: { x: "多少年后收到", y: "今天的价值（欧）", r: "每年 {r}", s: "{n} 年后收到的 100 欧，今天分别值 {a}、{b} 和 {c} 欧。" },
  en: { x: "years until it is received", y: "value today (€)", r: "{r} a year", s: "100 euros received in {n} years are worth {a}, {b} and {c} euros today." },
};
const pct = (v: number) => `${Math.round(v * 100)}%`;
const now = (r: number, n: number) => 100 / (1 + r) ** n;
const sentence = (p: P, lang: Lang) => fill(labels[lang].s, { n: p.years, a: one(now(p.a, p.years)), b: one(now(p.b, p.years)), c: one(now(p.c, p.years)) });
function render(st: State<P>, lang: Lang): string {
  const W = st.w, L = labels[lang], p = st.p, top = say([sentence(p, lang)], W), rows = [{ r: p.a, color: R.cash }, { r: p.b, color: R.other }, { r: p.c, color: R.loss }], xs = Array.from({ length: 41 }, (_v, i) => i / 2);
  const key = legend(4, top.bottom + 14, W - 8, rows.map((q) => ({ kind: "line" as const, color: q.color, label: fill(L.r, { r: pct(q.r) }) })));
  const f = frame({ w: W, top: top.bottom + key.height + 20, height: 230, yDomain: [0, 100], xDomain: [0, 20], xTitle: L.x, yTitle: L.y });
  return svg(W, f.bottom + 44, sentence(p, lang), top.svg, key.svg, frameAxes(f, { xTitle: L.x, yTitle: L.y }),
    ...rows.map((q) => curve(f, xs, xs.map((x) => now(q.r, x)), { stroke: q.color, "stroke-width": 2.4 })),
    ...rows.map((q) => dots(f, [[p.years, now(q.r, p.years)]], { fill: q.color, r: 5 }) + text(f.x(p.years) + 8, f.y(now(q.r, p.years)) - 7, one(now(q.r, p.years)), { "font-size": TYPE.small, fill: C.ink, class: "fig-t-halo" })));
}
const rate = (en: string, zh: string, def: number) => ({ kind: "range" as const, label: { en, zh }, min: 0, max: 0.4, default: def, step: 0.01, percent: true });
export default defineFigure({
  name: "discounting",
  title: { en: "Later money, today’s value", zh: "以后的钱，今天的价值" },
  labels,
  params: { years: { kind: "range", label: { en: "Years until it is received", zh: "多少年后收到" }, min: 0, max: 18, default: 10, step: 1 }, a: rate("First rate", "第一条线的年回报", 0.05), b: rate("Second rate", "第二条线的年回报", 0.1), c: rate("Third rate", "第三条线的年回报", 0.2) },
  render: (st, lang) => render(st as State<P>, lang),
  describe: (st, lang) => sentence((st as State<P>).p, lang),
});
