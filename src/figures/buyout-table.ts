// Transfer 3: the table at which a company changes hands. The benefits of joining the two
// companies lie on it as bundles of money. The slider sets the premium, and the bundles go
// to the advisers and the seller first; what is missing the buyer adds from its own pocket.
import { defineFigure, type Lang, type State } from "bookkit/figures/types.ts";
import { el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { euro, fill } from "./lib/money.ts";
import { person } from "./lib/things.ts";
import { bundle, para, paraHeight, tag } from "./lib/scene-3.ts";
import { ADVICE, OWN, TOGETHER, deal } from "../sim/scene-3.ts";

type P = { premium: number };
const labels = {
  zh: { own: "公司自己经营", premium: "溢价", price: "成交价", seller: "卖方", advice: "律师、顾问和整合", buyer: "买方", more: "多得 {v}", costs: "费用 {v}", gain: "多得 {v}", loss: "少了 {v}", green: "合在一起的好处，共 {v} 万欧", own2: "买方自己贴的钱", each: "一叠 100 万欧", unit: "万欧",
    sLoss: "成交价 {p} 万欧时，好处全部给了别人，买方还要自己贴 {b} 万欧。", sGain: "成交价 {p} 万欧时，卖方多得 {s} 万欧，买方多得 {b} 万欧。", sNone: "按 {p} 万欧成交，扣掉费用以后，好处全部归买方，卖方没有理由卖。", note: "桌上的钱按今天的价值算。拖动溢价，看两家公司合在一起的好处分给了谁。溢价超过 18%，买方就开始亏。" },
  en: { own: "The company alone", premium: "Premium", price: "Price", seller: "Seller", advice: "Lawyers, advisers, integration", buyer: "Buyer", more: "gains {v}", costs: "cost {v}", gain: "gains {v}", loss: "loses {v}", green: "Benefits of joining, €{v} million in all", own2: "Paid from the buyer’s own pocket", each: "One bundle is €1 million", unit: "€ million",
    sLoss: "At {p} million euros, others get all the benefits, and the buyer adds {b} million euros of its own.", sGain: "At {p} million euros, the seller gains {s} million euros and the buyer {b} million euros.", sNone: "At {p} million euros, all the benefits after costs go to the buyer, and the seller has no reason to sell.", note: "The money on the table is in today’s value. Move the premium and watch who gets the benefits of joining the two companies. Above a premium of 18% the buyer loses." },
};
const amount = (v: number, lang: Lang) => (lang === "zh" ? euro(Math.abs(v) * 100) : (Math.round(Math.abs(v) * 100) / 100).toString());
const sentences = (p: P, lang: Lang) => { const d = deal(p.premium), l = labels[lang]; return [fill(p.premium < 0.005 ? l.sNone : d.buyer < 0 ? l.sLoss : l.sGain, { p: amount(d.price, lang), s: amount(d.seller, lang), b: amount(d.buyer, lang) }), l.note]; };
function render(st: State<P>, lang: Lang): string {
  const W = st.w, l = labels[lang], d = deal(st.p.premium), says = sentences(st.p, lang), top = say(says, W), wide = W >= 560, m = (v: number) => amount(v, lang);
  // The company that is sold, with its ticket.
  const y0 = top.bottom + 12, tw = wide ? 230 : 188, fx = W / 2 - (tw + 128) / 2, ground = y0 + 98, tx = fx + 134;
  const factory = [
    el("path", { d: `M${fx},${ground}V${y0 + 48}l30,-18v18l30,-18v18l30,-18V${ground}Z`, fill: R.cash, "fill-opacity": 0.22, stroke: R.cash, "stroke-width": 1.4 }), el("path", { d: `M${fx + 92},${ground}l3,-88h12l3,88Z`, fill: R.cash, "fill-opacity": 0.4, stroke: R.cash, "stroke-width": 1.4 }),
    ...[0, 1, 2].map((i) => el("rect", { x: fx + 9 + i * 28, y: y0 + 60, width: 15, height: 13, fill: C.paper, stroke: R.cash })),
    el("path", { d: `M${fx + 110},${y0 + 16}q${(tx - fx - 110) / 2 + 20},-14 ${tw / 2 + tx - fx - 110},2`, fill: "none", stroke: C.ink2, "stroke-width": 1.2 }),
    tag(tx, y0 + 8, tw, 90, 0),
    ...([[l.own, m(OWN)], [l.premium, `+${m(d.seller)}`]] as const).flatMap(([s, v], i) => [text(tx + 11, y0 + 38 + i * 19, s, { "font-size": TYPE.body, class: "fig-t" }), text(tx + tw - 11, y0 + 38 + i * 19, v, { "font-size": TYPE.body, "text-anchor": "end", class: "fig-t" })]),
    el("line", { x1: tx + 10, x2: tx + tw - 10, y1: y0 + 64, y2: y0 + 64, stroke: C.ink2 }), text(tx + 11, y0 + 84, `${l.price}, ${l.unit}`.replace(", 万欧", "，万欧"), { "font-size": TYPE.body, class: "fig-t-strong" }), text(tx + tw - 11, y0 + 84, m(d.price), { "font-size": 15, "text-anchor": "end", class: "fig-t-strong" }),
  ].join("");
  // The table, the three parties behind it and the money in front of each.
  const col = W / 3, py = ground + 78, bw = wide ? 34 : 29, bh = 14, gap = 4, per = wide ? 5 : 3, rows = Math.ceil(OWN * 0.4 / per), nameAt = (i: number) => ({ size: i || wide ? TYPE.body : TYPE.small, cls: "fig-t-strong", mid: true, lh: 14 }), money = 16 + Math.max(...[l.advice, l.seller, l.buyer].map((s, i) => paraHeight(s, col - 10, nameAt(i ? 1 : 0)))), th = money + rows * (bh + gap) + 28;
  let green = TOGETHER;
  const heap = (cx: number, total: number, gone = false) => {
    const out: string[] = [], free = gone ? 0 : Math.min(green, total), across = Math.min(per, total), x0 = cx - (across * bw + (Math.ceil(across) - 1) * gap) / 2;
    if (!gone) green -= free;
    // Each place holds one million euros; a place may be part benefit, part own money.
    for (let i = 0; i < Math.ceil(total - 1e-9); i++) {
      const x = x0 + (i % per) * (bw + gap), y = py + money + Math.floor(i / per) * (bh + gap), end = Math.min(1, total - i), g = Math.max(0, Math.min(end, free - i));
      if (gone) out.push(bundle(x, y, bw, bh, R.loss, end, true));
      else { if (g > 0.01) out.push(bundle(x, y, bw, bh, R.gain, g)); if (end - g > 0.01) out.push(bundle(x + bw * g, y, bw, bh, R.loss, end - g)); }
    }
    return out.join("");
  };
  const parties: Array<[string, string, string, number, boolean]> = [[l.advice, fill(l.costs, { v: m(ADVICE) }), C.ink2, ADVICE, false], [l.seller, fill(l.more, { v: m(d.seller) }), R.other, d.seller, false], [l.buyer, fill(d.buyer < 0 ? l.loss : l.gain, { v: m(d.buyer) }), R.cash, Math.abs(d.buyer), d.buyer < 0]];
  const place = [1, 0, 2].map((c) => col * (c + 0.5)), ly = py + th + 20;
  const seats = parties.map(([name, what, color, v, gone], i) => {
    const cx = place[i];
    return person(cx, py, 58, color, 0.9) + para(cx, py + 7, name, col - 10, nameAt(i)) + heap(cx, v, gone) + text(cx, py + th - 10, what, { "font-size": TYPE.label, "text-anchor": "middle", class: "fig-t-strong", ...(gone ? { fill: R.loss } : {}) });
  });
  const keys: Array<[string, string]> = [[R.gain, fill(l.green, { v: m(TOGETHER) })], [R.loss, l.own2]], step = wide ? 0 : 18;
  return svg(W, ly + (wide ? 8 : 44), says.join(" "), top.svg, factory,
    el("rect", { x: 0, y: py, width: W, height: th, rx: 8, fill: C.panel, stroke: C.ink3 }), ...seats,
    ...keys.map(([c, s], i) => { const x = wide ? 4 + i * 262 : 4, y = ly + i * step; return bundle(x, y - 10, 24, 12, c) + text(x + 31, y, s, { "font-size": TYPE.small, class: "fig-t" }); }),
    text(wide ? W - 4 : 4, ly + (wide ? 0 : 36), l.each, { "font-size": TYPE.small, "text-anchor": wide ? "end" : "start", class: "fig-t-muted" }));
}
export default defineFigure({
  name: "buyout-table", title: { en: "Who gets the benefits of an acquisition", zh: "一次收购的好处归谁" }, labels,
  params: { premium: { kind: "range", label: { en: "Premium", zh: "溢价" }, min: 0, max: 0.4, default: 0.3, step: 0.01, percent: true } },
  render: (st, lang) => render(st as State<P>, lang), describe: (st, lang) => sentences((st as State<P>).p, lang).join(" "),
});
