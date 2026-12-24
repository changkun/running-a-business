// Transfer 9: the same software on a shelf with the price of five countries, and under each
// price the coins the customer pays: tax withheld, variable cost, and what is left.
import { defineFigure, type Lang, type State } from "bookkit/figures/types.ts";
import { el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { fill } from "./lib/money.ts";
import { coins, rect } from "./lib/scene-4.ts";
import { monthLeft, SEA } from "../sim/scene-4.ts";

type P = { variable: string };
const labels = {
  zh: { names: "德国|新加坡|马来西亚|印度尼西亚|越南", high: "越南每月只剩 {v} 欧。印度尼西亚的客户扣掉 20% 的税以后，付的钱还不够变动成本，差 {i} 欧。", low: "变动成本降到 10 欧以后，越南每月剩 {v} 欧，印度尼西亚扣税以后剩 {i} 欧。", note: "价签是每月多少欧，一枚硬币是 5 欧。灰色的付变动成本，绿色的是剩下的，空心的由客户扣下来交税。", left: "剩 {n} 欧", short: "差 {n} 欧", tax: "扣税 {n}" },
  en: { names: "Germany|Singapore|Malaysia|Indonesia|Vietnam", high: "In Vietnam only {v} euros a month are left. In Indonesia the customer withholds 20% tax, and what arrives is {i} euros short of the variable cost.", low: "With the variable cost down to 10 euros, {v} euros a month are left in Vietnam, and {i} euros in Indonesia after tax is withheld.", note: "Price tags are in euros a month, and one coin is 5 euros. Gray coins pay the variable cost, green ones are left, and hollow ones are withheld by the customer for tax.", left: "{n} left", short: "{n} short", tax: "Tax {n}" },
};
const d1 = (v: number) => Math.abs(v).toFixed(1);
const texts = (p: P, lang: Lang) => { const L = labels[lang], c = Number(p.variable); return [fill(c === 30 ? L.high : L.low, { v: d1(monthLeft(SEA[4], c).left), i: d1(monthLeft(SEA[3], c).left) }), L.note]; };
function render(st: State<P>, lang: Lang): string {
  const W = st.w, L = labels[lang], cost = Number(st.p.variable), says = texts(st.p, lang), top = say(says, W), narrow = W < 480, names = L.names.split("|"), col = W / 5;
  const y0 = top.bottom + 20, bw = narrow ? 34 : 48, bh = narrow ? 46 : 60, shelf = y0 + 8 + bh, t = 7.5, unit = 5, counter = shelf + 34 + (100 / unit) * t + 12, cw = narrow ? 34 : 52, at = (v: number) => counter - (v / unit) * t;
  const cols = SEA.map((c, i) => {
    const cx = col * (i + 0.5), m = monthLeft(c, cost), short = m.left < 0, x = cx - bw / 2;
    return [
      text(cx, y0, names[i], { "font-size": narrow ? TYPE.small : TYPE.body, "text-anchor": "middle", class: "fig-t-strong" }),
      // The box: a cover with a window on it, and a narrow side.
      rect(x, shelf - bh, bw, bh, { fill: C.paper, stroke: C.ink2, "stroke-width": 1.2 }), el("path", { d: `M${x + bw},${shelf - bh}l6,4V${shelf}h-6Z`, fill: C.ink3, "fill-opacity": 0.35, stroke: C.ink2, "stroke-width": 1 }),
      rect(x + bw * 0.16, shelf - bh * 0.78, bw * 0.68, bh * 0.4, { rx: 2, fill: R.cash, "fill-opacity": 0.2, stroke: R.cash, "stroke-width": 1 }), el("line", { x1: x + bw * 0.16, x2: x + bw * 0.84, y1: shelf - bh * 0.66, y2: shelf - bh * 0.66, stroke: R.cash }),
      ...[0.24, 0.14].map((k) => el("line", { x1: x + bw * 0.2, x2: x + bw * (k + 0.5), y1: shelf - bh * k, y2: shelf - bh * k, stroke: C.ink3 })),
      // The price on the edge of the shelf.
      rect(cx - 23, shelf + 1, 46, 19, { rx: 2, fill: C.paper, stroke: C.ink2, "stroke-width": 1 }), text(cx, shelf + 15, c.price.toFixed(1), { "font-size": TYPE.body, "text-anchor": "middle", class: "fig-t-strong" }),
      coins(cx, counter, cw, t, unit, 0, Math.min(cost, m.received), { fill: C.ink3, "fill-opacity": 0.55 }),
      short ? rect(cx - cw / 2 - 2, at(cost), cw + 4, at(m.received) - at(cost), { fill: R.loss }) : coins(cx, counter, cw, t, unit, cost, m.received, { fill: R.gain, "fill-opacity": 0.9 }),
      m.tax ? coins(cx, at(m.received) - (short ? 4 + at(m.received) - at(cost) - 2 : 2), cw, t, unit, 0, m.tax, { fill: C.paper, stroke: C.ink2, "stroke-width": 1 }) + text(cx, at(c.price) - 10, fill(L.tax, { n: d1(m.tax) }), { "font-size": TYPE.small, "text-anchor": "middle", class: "fig-t-halo" }) : "",
      text(cx, counter + 18, fill(short ? L.short : L.left, { n: d1(m.left) }), { "font-size": narrow ? TYPE.small : TYPE.body, "text-anchor": "middle", fill: short ? R.loss : R.gain, class: "fig-t-strong" }),
    ].join("");
  });
  const cy = at(cost);
  return svg(W, counter + 26, says.join(" "), top.svg,
    rect(0, shelf, W, 21, { fill: C.panel, stroke: C.rule, "stroke-width": 0.8 }),
    ...cols, el("line", { x1: 0, x2: W, y1: counter, y2: counter, stroke: C.ink2, "stroke-width": 1.6 }),
    ...[0, 1, 2, 3, 4, 5].map((i) => el("line", { x1: i ? col * (i - 0.5) + cw / 2 + 5 : 0, x2: i === 5 ? W : col * (i + 0.5) - cw / 2 - 5, y1: cy, y2: cy, stroke: C.ink2, "stroke-width": 1, "stroke-dasharray": "2 3" })));
}
export default defineFigure({
  name: "shelf-five-countries", title: { en: "One product with five prices", zh: "同一件商品的五个价格" }, labels,
  params: { variable: { kind: "choice", label: { en: "Variable cost a month", zh: "每月变动成本" }, options: [{ value: "30", label: { en: "30 euros", zh: "30 欧" } }, { value: "10", label: { en: "10 euros", zh: "10 欧" } }], default: "30", control: "buttons" } },
  render: (st, lang) => render(st as State<P>, lang), describe: (st, lang) => texts((st as State<P>).p, lang).join(" "),
});
