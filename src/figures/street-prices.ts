// Principle 2: one street at three moments, more shops and a lower price each time, and the
// same street when a customer has to pay 600 euros to change over.
import { defineFigure, type Lang } from "bookkit/figures/types.ts";
import { el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { person, shop } from "./lib/things.ts";
import { block, coins, key } from "./lib/scene-1.ts";
import { NORMAL, extraPrice, yearlyProfit } from "../sim/scene-1.ts";

const COIN = 10_000, PLOTS = 5;
const labels = {
  zh: { s: "价格从 100 欧降到 75 欧，每家的年利润从 180,000 欧降到 30,000 欧，就没有人再来开店。", note: "最后一条街上，客户换一家要花 600 欧，所以第一家还能向老客户收 100 欧。", a: "每月 100 欧：利润很高，很多人想来开店", b: "每月 80 欧：店多了，价格低了，仍有人想来", c: "每月 75 欧：只剩正常回报，没有人再来", d: "有更换成本：第一家比隔壁贵 25 欧，老客户也不走", k1: "正常回报，一枚是每年 10,000 欧", k2: "超额利润", k3: "想来开店的人", gate: "换一家要花 600 欧", eur: "{p} 欧" },
  en: { s: "As the price falls from 100 to 75 euros, each shop’s yearly profit falls from 180,000 to 30,000 euros, and nobody else opens one.", note: "On the last street, changing to another shop costs a customer 600 euros, so the first shop can still charge its existing customers 100 euros.", a: "100 euros a month: profit is high, and many want to open a shop", b: "80 euros a month: more shops, a lower price, and some still want to come", c: "75 euros a month: only the normal return is left, and nobody comes", d: "With a cost of changing: the first shop charges 25 euros more, and its customers stay", k1: "Normal return, one coin is 10,000 euros a year", k2: "Excess profit", k3: "Wants to open a shop", gate: "Changing costs €600", eur: "€{p}" },
};
function render(W: number, lang: Lang): string {
  const L = labels[lang], top = say([L.s, L.note], W), narrow = W < 480, pw = W / PLOTS, sw = narrow ? 36 : 66, sh = narrow ? 48 : 60, cw = narrow ? 15 : 22;
  const legend = key(4, top.bottom + 14, W - 8, [{ c: C.ink3, t: L.k1 }, { c: R.gain, t: L.k2 }, { c: R.other, t: L.k3 }]);
  const rows = [{ t: L.a, prices: [100], want: 4 }, { t: L.b, prices: [80, 80, 80], want: 1 }, { t: L.c, prices: [75, 75, 75, 75], want: 0 }, { t: L.d, prices: [75 + extraPrice, 75, 75, 75], want: 0, gate: true }];
  let y = legend.bottom + 18;
  const body = rows.map((r) => {
    const head = block(4, y, r.t, W - 8, { cls: "fig-t-strong" }), high = Math.max(...r.prices.map((p) => (yearlyProfit(p) / COIN) * 4 + 12)), ground = head.bottom - 8 + Math.max(sh + 26, high);
    const lots = Array.from({ length: PLOTS }, (_v, i) => {
      const x = i * pw + (narrow ? 4 : 18), p = r.prices[i];
      if (p == null) return el("rect", { x: x + 1, y: ground - 5, width: sw + cw + 2, height: 5, fill: "none", stroke: C.ink3, "stroke-width": 1, "stroke-dasharray": "3 3" }) + (i < r.prices.length + r.want ? person(x + sw / 2 + 6, ground, narrow ? 28 : 34, R.other) : "");
      const board = narrow ? sw : 48, bx = x + (sw - board) / 2, by = ground - sh - 21;
      return shop(x, ground, sw, sh, R.cash) + el("path", { d: `M${bx + 8},${by + 16}V${ground - sh}M${bx + board - 8},${by + 16}V${ground - sh}`, stroke: C.ink3, "stroke-width": 1.2 }) +
        el("rect", { x: bx, y: by, width: board, height: 17, rx: 2, fill: C.paper, stroke: p > 75 ? R.gain : C.ink2, "stroke-width": 1.2 }) +
        text(x + sw / 2, by + 12.5, L.eur.replace("{p}", String(p)), { "text-anchor": "middle", "font-size": TYPE.small, class: "fig-t-strong" }) +
        coins(x + sw + (narrow ? 4 : 8), ground, cw, yearlyProfit(p) / COIN, NORMAL / COIN, C.ink3, R.gain);
    });
    // The gate between the first shop and the rest: the cost of changing over.
    const gl = (narrow ? 4 + sw + 4 + cw : 18 + sw + 8 + cw) + (narrow ? 2 : 6), gr = pw + (narrow ? 3 : 12), gt = ground - sh * 0.62, mid = (gl + gr) / 2;
    const gate = r.gate ? el("path", { d: `M${gl},${ground}V${gt}M${gr},${ground}V${gt}`, stroke: R.loss, "stroke-width": narrow ? 2 : 3 }) + el("path", { d: [0.15, 0.45, 0.75].map((k) => `M${gl},${gt + (ground - gt) * k}H${gr}`).join(""), stroke: R.loss, "stroke-width": 2 }) : "";
    const out = head.svg + el("line", { x1: 0, x2: W, y1: ground, y2: ground, stroke: C.ink2, "stroke-width": 1.4 }) + lots.join("") + gate + (r.gate ? text(Math.max(mid, 66), ground + 14, L.gate, { "text-anchor": "middle", "font-size": TYPE.small, fill: R.loss, class: "fig-t-strong" }) : "");
    y = ground + (r.gate ? 22 : 32);
    return out;
  });
  return svg(W, y, `${L.s} ${L.note}`, top.svg, legend.svg, ...body);
}
export default defineFigure({ name: "street-prices", title: { en: "One street as more shops open", zh: "一条街上的店越来越多" }, labels, params: {}, render: (st, lang) => render(st.w, lang), describe: (_st, lang) => `${labels[lang].s} ${labels[lang].note}` });
