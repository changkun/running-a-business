// Monthly profit against the number of customers for two ways of working: more fixed cost
// and a larger margin, or less of both.
import { defineFigure, type Lang, type State } from "bookkit/figures/types.ts";
import { el, svg } from "bookkit/figures/lib/svg.ts";
import { C } from "bookkit/figures/lib/theme.ts";
import { curve, dots, frame, frameAxes, legend } from "bookkit/figures/lib/plot.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { euro, fill, thousands } from "./lib/money.ts";
import { breakEven } from "../sim/company.ts";

type P = { fa: number; ma: number; fb: number; mb: number };
const labels = {
  zh: { x: "客户数", y: "每月利润（千欧）", a: "甲，自己做", b: "乙，外包", s: "甲从 {a} 个客户起不亏损，乙从 {b} 个起。", cross: "客户数超过 {n} 个时，甲赚得更多。", none: "客户再多，两条线也不相交。" },
  en: { x: "customers", y: "profit a month (€ thousand)", a: "A, in-house", b: "B, outsourced", s: "A breaks even from {a} customers, B from {b}.", cross: "Above {n} customers A earns more.", none: "The two lines do not cross at any number of customers." },
};
const meet = (p: P) => ((p.fa - p.fb) * 1000) / (p.ma - p.mb);
const lines = (p: P, lang: Lang) => { const L = labels[lang], n = meet(p); return [fill(L.s, { a: euro(breakEven(p.fa * 1000, p.ma)), b: euro(breakEven(p.fb * 1000, p.mb)) }), Number.isFinite(n) && n > 0 ? fill(p.ma > p.mb ? L.cross : lang === "zh" ? "客户数超过 {n} 个时，乙赚得更多。" : "Above {n} customers B earns more.", { n: euro(n) }) : L.none]; };
function render(st: State<P>, lang: Lang): string {
  const W = st.w, L = labels[lang], p = st.p, say2 = lines(p, lang), top = say(say2, W), n = meet(p), hi = 600;
  const pa = (x: number) => p.ma * x - p.fa * 1000, pb = (x: number) => p.mb * x - p.fb * 1000, ys = [pa(0), pb(0), pa(hi), pb(hi)];
  const key = legend(4, top.bottom + 14, W - 8, [{ kind: "line", color: R.cash, label: L.a }, { kind: "line", color: R.other, label: L.b }]);
  const f = frame({ w: W, top: top.bottom + key.height + 20, height: W < 480 ? 220 : 260, yDomain: [Math.floor(Math.min(0, ...ys) / 10_000) * 10_000, Math.ceil(Math.max(10_000, ...ys) / 10_000) * 10_000], xDomain: [0, hi], xTitle: L.x, yTitle: L.y, yFormat: thousands });
  const at = (F: number, m: number) => F * 1000 / m;
  return svg(W, f.bottom + 44, say2.join(" "), top.svg, key.svg, frameAxes(f, { xTitle: L.x, yTitle: L.y, yFormat: thousands }),
    el("line", { x1: f.left, x2: f.right, y1: f.y(0), y2: f.y(0), stroke: C.ink, "stroke-width": 1.4 }),
    curve(f, [0, hi], [pa(0), pa(hi)], { stroke: R.cash, "stroke-width": 2.4 }), curve(f, [0, hi], [pb(0), pb(hi)], { stroke: R.other, "stroke-width": 2.4 }),
    at(p.fa, p.ma) <= hi ? dots(f, [[at(p.fa, p.ma), 0]], { fill: R.cash, r: 5 }) : "", at(p.fb, p.mb) <= hi ? dots(f, [[at(p.fb, p.mb), 0]], { fill: R.other, r: 5 }) : "",
    n > 0 && n <= hi ? dots(f, [[n, pa(n)]], { fill: C.ink, r: 5 }) : "");
}
const fixed = (en: string, zh: string, def: number) => ({ kind: "range" as const, label: { en, zh }, min: 2, max: 40, default: def, step: 1 });
const unit = (en: string, zh: string, def: number) => ({ kind: "range" as const, label: { en, zh }, min: 10, max: 100, default: def, step: 5 });
export default defineFigure({
  name: "operating-leverage",
  title: { en: "Two cost structures", zh: "两种成本结构" },
  labels,
  params: { fa: fixed("A: fixed cost (€ thousand)", "甲的固定成本（千欧）", 20), ma: unit("A: gross margin per customer (€)", "甲的单客毛利（欧）", 70), fb: fixed("B: fixed cost (€ thousand)", "乙的固定成本（千欧）", 8), mb: unit("B: gross margin per customer (€)", "乙的单客毛利（欧）", 40) },
  render: (st, lang) => render(st as State<P>, lang),
  describe: (st, lang) => lines((st as State<P>).p, lang).join(" "),
});
