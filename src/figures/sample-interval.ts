// The same share found in samples of four sizes, with the exact 95% interval of each.
import { defineFigure, type Lang, type State } from "bookkit/figures/types.ts";
import { el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { frame, frameAxes } from "bookkit/figures/lib/plot.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { fill } from "./lib/money.ts";
import { interval } from "../sim/stats.ts";

type P = { share: number };
const SIZES = [10, 40, 100, 400];
const labels = {
  zh: { y: "真实比例可能的范围", n: "{n} 人", of: "{k} 人", s: "同样是 {p}：10 人的范围宽 {a} 个百分点，400 人的宽 {b} 个百分点。" },
  en: { y: "range the true share may lie in", n: "{n} people", of: "{k} of them", s: "The same {p}: the range is {a} percentage points wide with 10 people and {b} with 400." },
};
const pct = (v: number) => `${Math.round(v * 100)}%`;
const rows = (p: P) => SIZES.map((n) => { const k = Math.round(n * p.share), [lo, hi] = interval(k, n); return { n, k, lo, hi, share: k / n }; });
const sentence = (p: P, lang: Lang) => { const r = rows(p), w = (i: number) => Math.round((r[i].hi - r[i].lo) * 100); return fill(labels[lang].s, { p: pct(p.share), a: w(0), b: w(3) }); };
function render(st: State<P>, lang: Lang): string {
  const W = st.w, L = labels[lang], r = rows(st.p), top = say([sentence(st.p, lang)], W);
  const f = frame({ w: W, top: top.bottom + 18, height: 220, yDomain: [0, 1], xDomain: [0, 4], xTicks: false, yTitle: L.y, yFormat: pct });
  return svg(W, f.bottom + 44, sentence(st.p, lang), top.svg, frameAxes(f, { yTitle: L.y, yFormat: pct, xTicks: false }),
    el("line", { x1: f.left, x2: f.right, y1: f.y(st.p.share), y2: f.y(st.p.share), stroke: C.ink3, "stroke-dasharray": "3 4" }),
    ...r.map((q, i) => {
      const x = f.x(i + 0.5), a = { stroke: R.cash, "stroke-width": 2.4 }, side = { "font-size": TYPE.small, class: "fig-t-muted fig-t-halo" };
      return [el("line", { x1: x, x2: x, y1: f.y(q.lo), y2: f.y(q.hi), ...a }), el("line", { x1: x - 7, x2: x + 7, y1: f.y(q.lo), y2: f.y(q.lo), ...a }), el("line", { x1: x - 7, x2: x + 7, y1: f.y(q.hi), y2: f.y(q.hi), ...a }),
        el("circle", { cx: x, cy: f.y(q.share), r: 4.6, fill: C.ink, stroke: C.paper, "stroke-width": 1.8 }),
        text(x + 11, f.y(q.hi) + 4, pct(q.hi), side), text(x + 11, f.y(q.lo) + 4, pct(q.lo), side),
        text(x, f.bottom + 18, fill(L.n, { n: q.n }), { "text-anchor": "middle", "font-size": W < 480 ? TYPE.small : TYPE.body }), text(x, f.bottom + 34, fill(L.of, { k: q.k }), { "text-anchor": "middle", "font-size": TYPE.small, class: "fig-t-muted" })].join("");
    }));
}
export default defineFigure({
  name: "sample-interval",
  title: { en: "One share, four sample sizes", zh: "同一个比例，四种样本人数" },
  labels,
  params: { share: { kind: "range", label: { en: "Share found in the sample", zh: "样本中的比例" }, min: 0, max: 1, default: 0.4, step: 0.1, percent: true } },
  render: (st, lang) => render(st as State<P>, lang),
  describe: (st, lang) => sentence((st as State<P>).p, lang),
});
