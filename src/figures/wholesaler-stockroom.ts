// Practice 20: two years of a wholesaler's balance sheet as what stands in the building: cash
// in the till, goods on the shelves, bills to collect and bills to pay. One piece is 10,000 euros.
import { defineFigure, type Lang } from "bookkit/figures/types.ts";
import { el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { euro } from "./lib/money.ts";
import { bundle } from "./lib/scene-2.ts";
import { SHEET } from "../sim/scene-2.ts";

const UNIT = 10, COLS = 11, ROWS = 6;
const labels = {
  zh: { years: "去年末|今年末", stock: "存货", cash: "现金", pay: "应付款", collect: "应收款", s: "货架满了，要付的账单也高了，现金只剩 35,000 欧，不够付你的 40,000 欧。", note: "一箱货、一张单子、一捆现金都代表 10,000 欧。先问：存货为什么增加了一半？" },
  en: { years: "End of last year|End of this year", stock: "Stock", cash: "Cash", pay: "Payables", collect: "Receivables", s: "The shelves are full, the pile of bills to pay is higher, and only 35,000 euros of cash are left. That does not cover your 40,000 euros.", note: "One box, one sheet of paper and one bundle of cash each stand for 10,000 euros. The first question to ask: why has stock risen by half?" },
};
function render(W: number, lang: Lang): string {
  const L = labels[lang], top = say([L.s, L.note], W), narrow = W < 480, y0 = top.bottom + 12, gap = 12, pw = narrow ? W : (W - gap) / 2, H = 262, years = L.years.split("|");
  const room = (x: number, y: number, k: 0 | 1) => {
    const out: string[] = [], floor = y + H - 46, v = { stock: SHEET.stock[k], cash: SHEET.cash[k], pay: SHEET.payables[k], collect: SHEET.receivables[k] };
    out.push(el("rect", { x, y, width: pw, height: H, rx: 8, fill: C.panel }), el("path", { d: `M${x},${floor}H${x + pw}V${y + H - 8}a8,8 0 0 1 -8,8H${x + 8}a8,8 0 0 1 -8,-8Z`, fill: C.ink3, "fill-opacity": 0.22 }));
    out.push(text(x + 14, y + 24, years[k], { "font-size": TYPE.label, class: "fig-t-strong" }));
    // The shelves, filled from the lowest one.
    const bw = 12.6, bh = 15, step = 24, sx = x + 14, sw = COLS * (bw + 1.5) + 8, n = v.stock / UNIT;
    for (let r = 0; r < ROWS; r++) {
      const sy = floor - 6 - r * step;
      out.push(el("rect", { x: sx, y: sy, width: sw, height: 3, fill: C.ink2 }));
      for (let c = 0; c < COLS && r * COLS + c < n; c++) { const bx = sx + 5 + c * (bw + 1.5); out.push(el("rect", { x: bx, y: sy - bh, width: bw, height: bh - 0.5, fill: R.other, "fill-opacity": 0.42, stroke: R.other, "stroke-width": 0.9 }), el("line", { x1: bx + bw / 2, x2: bx + bw / 2, y1: sy - bh, y2: sy - bh + 5, stroke: R.other })); }
    }
    for (const px of [sx - 1, sx + sw - 2]) out.push(el("rect", { x: px, y: floor - 6 - (ROWS - 1) * step - 20, width: 3, height: (ROWS - 1) * step + 26, fill: C.ink2 }));
    // The desk: a till with bundles, and two piles of paper.
    const dx = sx + sw + 10, dw = x + pw - 8 - dx, desk = floor - 44;
    out.push(el("rect", { x: dx, y: desk, width: dw, height: 5, fill: C.ink2 }), el("rect", { x: dx + 4, y: desk + 5, width: 4, height: 39, fill: C.ink2 }), el("rect", { x: dx + dw - 8, y: desk + 5, width: 4, height: 39, fill: C.ink2 }));
    const pile = (px: number, amount: number, color: string) => { const m = amount / UNIT; for (let i = 0; i < m; i++) out.push(el("path", { d: `M${px + ((i * 7) % 4)},${desk - 2 * i - 0.8}h30`, stroke: color, "stroke-width": 1.5 })); return desk - 2 * m; };
    const label = (cx: number, yy: number, name: string, amount: number) => out.push(text(cx, yy - 19, name, { "font-size": TYPE.small, "text-anchor": "middle", class: "fig-t" }), text(cx, yy - 5, euro(amount * 1000), { "font-size": TYPE.small, "text-anchor": "middle", class: "fig-t-strong" }));
    const c1 = dx + dw * 0.24, c2 = dx + dw * 0.76;
    label(c1, pile(c1 - 17, v.collect, R.cash), L.collect, v.collect);
    label(c2, pile(c2 - 17, v.pay, R.loss), L.pay, v.pay);
    // Cash in the open drawer under the desk.
    const cn = v.cash / UNIT, cbw = 22, cbh = 7, cx0 = dx + 12;
    for (let i = 0; i < Math.ceil(cn); i++) out.push(bundle(cx0 + (i % 3) * (cbw + 2), floor - 1 - Math.floor(i / 3) * cbh, cbw, cbh, R.gain, Math.min(1, cn - i)));
    out.push(text(cx0 + 3 * cbw / 2 + 2, floor + 17, L.cash, { "font-size": TYPE.small, "text-anchor": "middle", class: "fig-t" }), text(cx0 + 3 * cbw / 2 + 2, floor + 32, euro(v.cash * 1000), { "font-size": TYPE.small, "text-anchor": "middle", class: "fig-t-strong" }));
    out.push(text(sx + sw / 2, floor + 17, L.stock, { "font-size": TYPE.small, "text-anchor": "middle", class: "fig-t" }), text(sx + sw / 2, floor + 32, euro(v.stock * 1000), { "font-size": TYPE.small, "text-anchor": "middle", class: "fig-t-strong" }));
    return out.join("");
  };
  const y2 = narrow ? y0 + H + 10 : y0, x2 = narrow ? 0 : pw + gap;
  return svg(W, y2 + H + 4, `${L.s} ${L.note}`, top.svg, room(0, y0, 0), room(x2, y2, 1));
}
export default defineFigure({ name: "wholesaler-stockroom", title: { en: "The wholesaler’s balance sheet as a stockroom", zh: "批发商的仓库和桌子" }, labels, params: {}, render: (st, lang) => render(st.w, lang), describe: (_st, lang) => `${labels[lang].s} ${labels[lang].note}` });
