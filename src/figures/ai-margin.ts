// Transfer 11: the monthly margin of one customer against how much the customer uses a
// product that pays for each use, under a flat price and with extra use charged.
import { defineFigure, type Lang, type State } from "bookkit/figures/types.ts";
import { el, svg } from "bookkit/figures/lib/svg.ts";
import { C } from "bookkit/figures/lib/theme.ts";
import { curve, dots, frame, frameAxes, legend } from "bookkit/figures/lib/plot.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { euro, fill } from "./lib/money.ts";

type P = { price: number; unit: number; included: number; extra: number };
export const OTHER = 10, HI = 12;
const labels = {
  zh: { x: "每月处理的单据（千份）", y: "每月毛利（欧）", flat: "固定月费", mixed: "超出部分另收费", s: "固定月费下，客户每月用到约 {n} 份，毛利就没有了。", never: "固定月费下，用到 12,000 份仍有毛利。", m: "超出部分另收费时，用到 12,000 份，毛利是 {b} 欧。" },
  en: { x: "documents a month (thousand)", y: "gross margin a month (€)", flat: "flat price", mixed: "extra use charged", s: "With a flat price the gross margin is gone at about {n} documents a month.", never: "With a flat price there is still a gross margin at 12,000 documents.", m: "With extra use charged, the gross margin at 12,000 documents is {b} euros." },
};
export const flat = (p: P, k: number) => p.price - OTHER - (p.unit / 100) * k * 1000;
export const mixed = (p: P, k: number) => flat(p, k) + (p.extra / 100) * Math.max(0, k - p.included) * 1000;
export const zero = (p: P) => ((p.price - OTHER) / (p.unit / 100)) / 1000;
const lines = (p: P, lang: Lang) => { const L = labels[lang], z = zero(p); return [z <= HI ? fill(L.s, { n: euro(Math.round(z * 10) * 100) }) : L.never, fill(L.m, { b: euro(mixed(p, HI)) })]; };
function render(st: State<P>, lang: Lang): string {
  const W = st.w, L = labels[lang], p = st.p, s = lines(p, lang), top = say(s, W), xs = [0, Math.min(HI, p.included), HI], z = zero(p);
  const key = legend(4, top.bottom + 14, W - 8, [{ kind: "line", color: R.loss, label: L.flat }, { kind: "line", color: R.gain, label: L.mixed }]);
  const all = [...xs.map((x) => flat(p, x)), ...xs.map((x) => mixed(p, x))], lo = Math.floor(Math.min(0, ...all) / 50) * 50, hi = Math.ceil(Math.max(50, ...all) / 50) * 50;
  const f = frame({ w: W, top: top.bottom + key.height + 20, height: W < 480 ? 220 : 240, yDomain: [lo, hi], xDomain: [0, HI], xTitle: L.x, yTitle: L.y, yFormat: euro });
  return svg(W, f.bottom + 44, s.join(" "), top.svg, key.svg, frameAxes(f, { xTitle: L.x, yTitle: L.y, yFormat: euro }),
    el("line", { x1: f.left, x2: f.right, y1: f.y(0), y2: f.y(0), stroke: C.ink, "stroke-width": 1.4 }),
    curve(f, xs, xs.map((x) => mixed(p, x)), { stroke: R.gain, "stroke-width": 2.4 }), curve(f, [0, HI], [flat(p, 0), flat(p, HI)], { stroke: R.loss, "stroke-width": 2.4 }),
    z <= HI ? dots(f, [[z, 0]], { fill: R.loss, r: 5 }) : "");
}
export default defineFigure({
  name: "ai-margin",
  title: { en: "Use and gross margin", zh: "用量和毛利" },
  labels,
  params: {
    price: { kind: "range", label: { en: "Price a month (€)", zh: "每月价格（欧）" }, min: 20, max: 300, default: 100, step: 10 },
    unit: { kind: "range", label: { en: "Model cost per document (cents)", zh: "每份单据的模型成本（欧分）" }, min: 0.1, max: 5, default: 1.12, step: 0.01 },
    included: { kind: "range", label: { en: "Documents included (thousand)", zh: "月费包含的份数（千份）" }, min: 0, max: 12, default: 3, step: 0.5 },
    extra: { kind: "range", label: { en: "Price per extra document (cents)", zh: "超出后每份的价格（欧分）" }, min: 0, max: 10, default: 3, step: 0.5 },
  },
  render: (st, lang) => render(st as State<P>, lang),
  describe: (st, lang) => lines((st as State<P>).p, lang).join(" "),
});
