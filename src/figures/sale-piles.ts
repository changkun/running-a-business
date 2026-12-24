// Practice 14: the company is sold, and the price is laid out in bundles of notes for the
// investors and the existing shareholders. A dashed place shows what the shares alone
// would give, so the bundles moved by the liquidation preference can be counted.
import { defineFigure, type Lang, type State } from "bookkit/figures/types.ts";
import { el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { euro, fill, pct1 } from "./lib/money.ts";
import { person, table } from "./lib/things.ts";
import { bundle, para } from "./lib/scene-2.ts";
import { THIRD, saleSplit } from "../sim/scene-2.ts";

type P = { price: number }; // thousand euros
const UNIT = 50_000;
const labels = {
  zh: { inv: "投资人", own: "原股东", invShare: "占三分之一", ownShare: "占三分之二的股份", gets: "{n} 欧", none: "公司卖 {p} 欧，全部归投资人，原股东一分也拿不到。", first: "公司卖 {p} 欧，原股东持有三分之二的股份，只拿到 {o} 欧，是卖价的 {q}。", share: "公司卖 {p} 欧，投资人改按三分之一分，原股东拿到 {o} 欧，正好三分之二。", note: "每捆 50,000 欧。虚线是只按股份分时应有的捆数。拖动价格，看虚线什么时候填满。" },
  en: { inv: "Investors", own: "Existing shareholders", invShare: "one third", ownShare: "two thirds of the shares", gets: "{n} euros", none: "If the company is sold for {p} euros, the investors take all of it, and the existing shareholders receive nothing.", first: "If the company is sold for {p} euros, the existing shareholders hold two thirds of the shares and receive only {o} euros, {q} of the price.", share: "If the company is sold for {p} euros, the investors choose their one third, and the existing shareholders receive {o} euros, exactly two thirds.", note: "Each bundle is 50,000 euros. The dashed places show the bundles each side would have by shares alone. Move the price and see when they fill up." },
};
const sentence = (p: number, lang: Lang) => {
  const L = labels[lang], s = saleSplit(p);
  return fill(s.owners < 1 ? L.none : s.byShare ? L.share : L.first, { p: euro(p), o: euro(s.owners), q: pct1(s.owners / p) });
};
function render(st: State<P>, lang: Lang): string {
  const W = st.w, L = labels[lang], p = st.p.price * 1000, s = saleSplit(p), top = say([sentence(p, lang), L.note], W), narrow = W < 480;
  const bw = narrow ? 31 : 62, bh = narrow ? 19 : 24, gap = narrow ? 3 : 6, y0 = top.bottom + 10, head = narrow ? 66 : 64, base = y0 + head + 18 + 3 * bh, edge = narrow ? 6 : 14, wide = (n: number) => n * bw + (n - 1) * gap;
  // The place of bundle i: rows of `wide`, the lowest row first.
  const place = (cx: number, n: number, i: number) => ({ x: cx - wide(n) / 2 + (i % n) * (bw + gap), y: base - Math.floor(i / n) * bh });
  const side = (cx: number, row: number, name: string, share: string, amount: number, byShares: number, color: string) => {
    const n = amount / UNIT, m = byShares / UNIT, out: string[] = [], left = cx - wide(row) / 2, max = wide(row);
    for (let i = 0; i < Math.ceil(m - 1e-6); i++) { const q = place(cx, row, i), part = Math.min(1, m - i); out.push(el("rect", { x: q.x, y: q.y - bh, width: bw * part, height: bh - 1.5, rx: 1.5, fill: "none", stroke: C.ink2, "stroke-width": 1.1, "stroke-dasharray": "3 3" })); }
    for (let i = 0; i < Math.ceil(n - 1e-6); i++) { const q = place(cx, row, i); out.push(bundle(q.x, q.y, bw, bh, color, Math.min(1, n - i))); }
    const ps = narrow ? 44 : 56, tx = left + ps * 0.72 + 10;
    return person(left + ps * 0.36, y0 + head, ps, color) + text(tx, y0 + head - 32, name, { "font-size": TYPE.label, class: "fig-t-strong" }) + para(tx, y0 + head - 15, share, max + 20 - (tx - left), { size: TYPE.small, muted: true }).svg +
      out.join("") + text(cx, base + 22, fill(L.gets, { n: euro(amount) }), { "font-size": TYPE.title, "text-anchor": "middle", class: "fig-t-strong" });
  };
  const bottom = base + 36;
  return svg(W, bottom + 4, `${sentence(p, lang)} ${L.note}`, top.svg, table(y0 + head, W, bottom - y0 - head),
    side(edge + wide(3) / 2, 3, L.inv, L.invShare, s.investors, p * THIRD, R.other),
    side(W - edge - wide(6) / 2, 6, L.own, L.ownShare, s.owners, p * (1 - THIRD), R.cash));
}
export default defineFigure({
  name: "sale-piles", title: { en: "The price of the company in bundles of notes", zh: "公司卖出后的钱，一捆一捆分" }, labels,
  params: { price: { kind: "range", label: { en: "Price of the company (€ thousand)", zh: "公司卖出的价格（千欧）" }, min: 200, max: 1200, default: 300, step: 50 } },
  render: (st, lang) => render(st as State<P>, lang), describe: (st, lang) => sentence((st as State<P>).p.price * 1000, lang),
});
