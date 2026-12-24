// Case 11: the stores in Asia and the operating profit they made, year by year, as two
// rows of bars over the same years.
import { defineFigure, type Lang } from "bookkit/figures/types.ts";
import { el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { euro } from "./lib/money.ts";

export const YEARS = [2021, 2022, 2023, 2024, 2025, 2026], STORES = [800, 1103, 1478, 1517, 1293, 1271], PROFIT = [110.5, 85, 60.2, 42.9, 29, 34.7];
const labels = {
  zh: { stores: "亚洲的店，年末家数", profit: "亚洲的经营利润，百万澳元", x: "年度，到年中结束", s: "三年里，亚洲的店从 800 家增加到 1,517 家，经营利润却从 110.5 百万澳元降到 42.9 百万澳元。", note: "2021 年度只有日本。以后加入了收购来的业务，所以增加的店不全是新开。" },
  en: { stores: "Stores in Asia at the end of the year", profit: "Operating profit in Asia, A$ million", x: "fiscal year, ending in the middle of the year", s: "In three years the stores in Asia rose from 800 to 1,517, while operating profit fell from A$110.5 million to A$42.9 million.", note: "2021 is Japan alone. Businesses bought later were added, so not all the additional stores were newly opened." },
};
function render(W: number, lang: Lang): string {
  const L = labels[lang], top = say([L.s, L.note], W), left = 4, step = (W - 8) / YEARS.length, half = Math.min(34, step * 0.36), h = W < 480 ? 104 : 118;
  const row = (y0: number, title: string, v: number[], max: number, color: string, show: (n: number) => string) => {
    const base = y0 + 34 + h, y = (n: number) => base - (n / max) * h;
    return text(left, y0 + 4, title, { "font-size": TYPE.body, class: "fig-t-strong" }) +
      v.map((n, i) => { const cx = left + (i + 0.5) * step; return el("rect", { x: cx - half, y: y(n), width: 2 * half, height: base - y(n), rx: 2, fill: color, "fill-opacity": i < 4 ? 0.8 : 0.35 }) + text(cx, y(n) - 6, show(n), { "text-anchor": "middle", "font-size": TYPE.small, class: "fig-t" }); }).join("") +
      el("line", { x1: left, x2: W - 4, y1: base, y2: base, stroke: C.ink3 });
  };
  const y1 = top.bottom + 24, y2 = y1 + h + 64, end = y2 + 34 + h;
  return svg(W, end + 38, `${L.s} ${L.note}`, top.svg, row(y1, L.stores, STORES, 1517, R.cash, euro), row(y2, L.profit, PROFIT, 110.5, R.loss, (n) => n.toFixed(1)),
    ...YEARS.map((y, i) => text(left + (i + 0.5) * step, end + 16, y, { "text-anchor": "middle", "font-size": TYPE.small, class: "fig-t-muted" })),
    text(W / 2, end + 33, L.x, { "text-anchor": "middle", "font-size": TYPE.small, fill: C.ink2 }));
}
export default defineFigure({ name: "dominos-stores", title: { en: "More stores, less profit", zh: "店多了，利润少了" }, labels, params: {}, render: (st, lang) => render(st.w, lang), describe: (_st, lang) => `${labels[lang].s} ${labels[lang].note}` });
