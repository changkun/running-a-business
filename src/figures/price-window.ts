// The prices at which both sides are better off: from the variable cost up to what the
// product saves the customer, less the cost of changing over.
import { defineFigure, type Lang, type State } from "bookkit/figures/types.ts";
import { el, labelWidth, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { linear } from "bookkit/figures/lib/scale.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { euro, fill } from "./lib/money.ts";

type P = { saving: number; belief: number; months: number; variable: number; price: number };
const SWITCH = 600, SHARE = 50; // the chapter's cost of changing over, and the other costs each customer carries
const labels = {
  zh: {
    top: "价格上限 {v}", low: "短期下限 {v}", long: "长期下限 {v}", price: "价格 {v}", buyer: "客户得到 {v}", seller: "公司得到 {v}", axis: "每月价格（欧）",
    ok: "价格 {p} 欧在区间内：客户每月多得 {b} 欧，公司每月得到毛利 {s} 欧。", high: "价格 {p} 欧高于客户的上限 {t} 欧，客户不会买。",
    under: "价格 {p} 欧低于变动成本 {l} 欧，每多一个客户就多亏一笔。", none: "上限 {t} 欧低于变动成本 {l} 欧，没有可行的价格。",
  },
  en: {
    top: "ceiling {v}", low: "short-run floor {v}", long: "long-run floor {v}", price: "price {v}", buyer: "customer gains {v}", seller: "company gains {v}", axis: "price a month (€)",
    ok: "At {p} euros both sides gain: {b} euros a month for the customer, {s} euros a month of gross margin for the company.", high: "At {p} euros the price is above the customer's ceiling of {t} euros: no sale.",
    under: "At {p} euros the price is below the variable cost of {l} euros: every further customer adds to the loss.", none: "The ceiling of {t} euros is below the variable cost of {l} euros: no price works.",
  },
};
const ceiling = (p: P) => p.belief * p.saving - SWITCH / p.months;
const sentence = (p: P, lang: Lang) => {
  const L = labels[lang], t = ceiling(p), v = { p: euro(p.price), t: euro(t), l: euro(p.variable), b: euro(t - p.price), s: euro(p.price - p.variable) };
  return fill(t < p.variable ? L.none : p.price > t ? L.high : p.price < p.variable ? L.under : L.ok, v);
};
function render(st: State<P>, lang: Lang): string {
  const W = st.w, L = labels[lang], p = st.p, t = ceiling(p), top = say([sentence(p, lang)], W);
  const hi = Math.max(t, p.price, p.variable + SHARE, 200) * 1.15, x = linear([0, hi], [14, W - 14]);
  const y = top.bottom + 62, h = 40, open = t >= p.variable, inside = open && p.price >= p.variable && p.price <= t;
  const mark = (v: number, s: string, color: string, up: boolean, row = 0) => {
    const px = x(Math.max(0, v)), half = labelWidth(s) * 11 / 12 / 2 + 3, cx = Math.min(W - half, Math.max(half, px)), ty = up ? y - 14 - row * 17 : y + h + 22 + row * 17;
    return [el("line", { x1: px, x2: px, y1: up ? ty + 4 : row ? y + h : y - 6, y2: up ? y + h + 6 : ty - 10, stroke: color, "stroke-width": 2 }), text(cx, ty, s, { "text-anchor": "middle", "font-size": TYPE.small, fill: color, class: "fig-t-halo" })].join("");
  };
  const part = (a: number, b: number, color: string, s: string) => {
    const w = x(b) - x(a), fits = labelWidth(s) + 8 < w;
    return el("rect", { x: x(a), y, width: Math.max(0, w), height: h, fill: color, "fill-opacity": 0.28 }) + (fits ? text((x(a) + x(b)) / 2, y + h / 2 + 4, s, { "text-anchor": "middle", "font-size": TYPE.body }) : "");
  };
  const ticks = x.ticks(W < 480 ? 4 : 6), base = y + h + 66;
  return svg(W, base + 40, sentence(p, lang), top.svg,
    el("rect", { x: x(0), y, width: x(hi) - x(0), height: h, fill: C.panel, stroke: C.rule }),
    inside ? part(p.variable, p.price, R.gain, fill(L.seller, { v: euro(p.price - p.variable) })) + part(p.price, t, R.cash, fill(L.buyer, { v: euro(t - p.price) })) : open ? part(p.variable, t, R.cash, "") : "",
    mark(p.variable, fill(L.low, { v: euro(p.variable) }), R.loss, false),
    mark(p.variable + SHARE, fill(L.long, { v: euro(p.variable + SHARE) }), C.ink2, false, 1),
    mark(t, fill(L.top, { v: euro(t) }), R.cash, true),
    mark(p.price, fill(L.price, { v: euro(p.price) }), C.ink, true, 1),
    el("line", { x1: x(0), x2: x(hi), y1: base, y2: base, stroke: C.rule }),
    ...ticks.map((v) => el("line", { x1: x(v), x2: x(v), y1: base, y2: base + 4, stroke: C.rule }) + text(x(v), base + 17, euro(v), { "text-anchor": "middle", "font-size": TYPE.small, class: "fig-t-muted" })),
    text(W / 2, base + 34, L.axis, { "text-anchor": "middle", "font-size": TYPE.small, class: "fig-t-muted" }));
}
export default defineFigure({
  name: "price-window",
  title: { en: "The prices that work for both sides", zh: "双方都愿意的价格" },
  labels,
  params: {
    saving: { kind: "range", label: { en: "Saved a month (€)", zh: "每月省下的花费（欧）" }, min: 50, max: 500, default: 250, step: 10 },
    belief: { kind: "range", label: { en: "Customer's confidence", zh: "客户的把握" }, min: 0.3, max: 1, default: 1, step: 0.05, percent: true },
    months: { kind: "range", label: { en: "Months of use", zh: "预计使用的月数" }, min: 3, max: 36, default: 12, step: 1 },
    variable: { kind: "range", label: { en: "Variable cost a month (€)", zh: "每月变动成本（欧）" }, min: 0, max: 200, default: 60, step: 10 },
    price: { kind: "range", label: { en: "Price a month (€)", zh: "每月价格（欧）" }, min: 10, max: 400, default: 150, step: 10 },
  },
  render: (st, lang) => render(st as State<P>, lang),
  describe: (st, lang) => sentence((st as State<P>).p, lang),
});
