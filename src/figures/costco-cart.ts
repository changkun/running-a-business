// Case 5: a cart with 100 dollars of goods, one carton a dollar, what is left of it after the
// goods, the stores and the administration are paid, and what the membership card adds.
import { defineFigure, type Lang } from "bookkit/figures/types.ts";
import { el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { fill } from "./lib/money.ts";
import { sheet } from "./lib/things.ts";
import { para, rect } from "./lib/scene-4.ts";
import { per100 } from "../sim/scene-4.ts";

const labels = {
  zh: { s: "一车 100 美元的商品，付完货款、开店和管理的费用，只剩 {l} 美元。会员卡另外带来 {f} 美元。", note: "一个纸箱是 1 美元的商品。绿色的一个半纸箱是商品剩下的，蓝色的来自会员卡。", receipt: "100 美元的去向", sub: "美元", goods: "商品成本", run: "开店和管理的费用", left: "商品剩下", card: "会员卡", fee: "年费，按 100 美元商品平摊", total: "合起来，经营利润 {p} 美元" },
  en: { s: "Of 100 dollars of goods, {l} are left once the goods, the stores and administration are paid. The membership card adds {f}.", note: "One carton is one dollar of goods. The green carton and a half are left from the goods, and the blue ones come from the card.", receipt: "Where the 100 dollars go", sub: "US dollars", goods: "Cost of the goods", run: "Stores and administration", left: "Left from the goods", card: "Membership card", fee: "The annual fee, spread over each 100 dollars of goods", total: "Operating profit in all: {p} dollars" },
};
const d1 = (v: number) => v.toFixed(1);
const texts = (lang: Lang) => { const q = per100(), L = labels[lang], v = { l: d1(q.left), f: d1(q.fee) }; return [fill(L.s, v), L.note]; };

// `n` one-dollar cartons in rows of ten from the bottom, cut into stretches of color.
function cartons(x: number, y: number, cw: number, ch: number, parts: { n: number; color: string; op: number }[]): string {
  const out: string[] = [];
  let at = 0;
  for (const p of parts) for (let end = at + p.n; at < end - 1e-9;) {
    const i = Math.floor(at + 1e-9), a = at - i, b = Math.min(1, end - i), px = x + (i % 10) * cw, py = y - (Math.floor(i / 10) + 1) * ch;
    out.push(rect(px + 1 + a * (cw - 2), py + 1, (b - a) * (cw - 2), ch - 2, { fill: p.color, "fill-opacity": p.op }));
    if (b === 1 || at + (b - a) >= end - 1e-9) out.push(rect(px + 1, py + 1, cw - 2, ch - 2, { rx: 1, fill: "none", stroke: C.ink3, "stroke-width": 0.7 }), el("line", { x1: px + cw * 0.36, x2: px + cw * 0.64, y1: py + ch / 2, y2: py + ch / 2, stroke: C.ink3, "stroke-width": 0.7, "stroke-opacity": 0.7 }));
    at = i + b;
  }
  return out.join("");
}
function render(W: number, lang: Lang): string {
  const L = labels[lang], q = per100(), says = texts(lang), top = say(says, W), narrow = W < 480, y0 = top.bottom + 16;
  // The cart: a basket that narrows downwards, a handle, a frame and two wheels.
  const cw = narrow ? 24 : 27, ch = 15, bw = cw * 10, bx = narrow ? 40 : 48, floor = y0 + 10 * ch + 10, line = { fill: "none", stroke: C.ink2, "stroke-width": 2.4, "stroke-linecap": "round", "stroke-linejoin": "round" };
  const cart = [
    cartons(bx, floor, cw, ch, [{ n: q.goods, color: C.ink3, op: 0.16 }, { n: q.running, color: R.other, op: 0.55 }, { n: q.left, color: R.gain, op: 0.95 }]),
    el("path", { d: `M${bx - 34},${y0 - 2}h16L${bx - 5},${floor + 3}H${bx + bw + 5}L${bx + bw + 14},${y0 - 2}`, ...line }),
    el("path", { d: `M${bx - 4},${floor + 4}l8,20H${bx + bw - 4}`, ...line }),
    ...[bx + 22, bx + bw - 26].map((x) => el("circle", { cx: x, cy: floor + 35, r: 8, fill: C.paper, stroke: C.ink2, "stroke-width": 2.4 }) + el("circle", { cx: x, cy: floor + 35, r: 2, fill: C.ink2 })),
  ].join("");
  // The receipt, and the card with its own cartons.
  const rx = narrow ? 16 : bx + bw + 44, rw = W - rx - (narrow ? 16 : 8), ry = narrow ? floor + 62 : y0 - 6;
  const s = sheet(rw, { head: L.receipt, sub: L.sub, torn: true, rows: [{ l: L.goods, r: d1(q.goods) }, { l: L.run, r: d1(q.running), tint: R.other }, { l: L.left, r: d1(q.left), strong: true, rule: true, tint: R.gain }] });
  const cy = ry + s.h + 16, unit = 2 * cw + 8, fee = para(rx + 14, cy + 40, L.fee, rw - 40 - unit), cardH = Math.max(64, 46 + fee.h);
  const card = [
    rect(rx, cy, rw, cardH, { rx: 9, fill: C.paper, stroke: R.cash, "stroke-width": 1.6 }),
    text(rx + 14, cy + 22, L.card, { "font-size": TYPE.label, class: "fig-t-strong" }), fee.svg,
    cartons(rx + rw - unit - 6, cy + 24 + ch, cw, ch, [{ n: q.fee, color: R.cash, op: 0.9 }]),
    text(rx + rw - unit + cw - 5, cy + 24 + ch + 18, `+${d1(q.fee)}`, { "font-size": TYPE.body, "text-anchor": "middle", class: "fig-t-strong" }),
  ].join("");
  const ty = cy + cardH + 24, h = Math.max(ty + 10, floor + 52);
  return svg(W, h, says.join(" "), top.svg, cart, s.draw(rx, ry), card, text(rx + 2, ty, fill(L.total, { p: d1(q.profit) }), { "font-size": TYPE.label, class: "fig-t-strong" }));
}
export default defineFigure({ name: "costco-cart", title: { en: "A cart with 100 dollars of goods", zh: "一车 100 美元的商品" }, labels, params: {}, render: (st, lang) => render(st.w, lang), describe: (_st, lang) => texts(lang).join(" ") });
