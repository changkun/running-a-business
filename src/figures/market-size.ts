// Transfer 5: shares of the world market for information technology and telecoms, 2026
// (forecast). Amounts are the share of a total of 5.9 trillion euros.
import { defineFigure, type Lang } from "bookkit/figures/types.ts";
import { el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";

export const SHARE = [41, 11, 11, 4.5, 3.8, 3.7, 2.6, 23], GROWTH = [12.7, 5.4, 5.7, 4.0, 4.1, 5.3, 10.1, 5.8];
const labels = {
  zh: { names: "美国|中国|欧盟（不含德国）|日本|德国|英国|印度|其余地区", grow: "增长 {g}%", s: "美国占全球市场的 41%，增长也最快。", note: "条形是占全球市场的份额，右边是比 2025 年增长多少。" },
  en: { names: "United States|China|EU without Germany|Japan|Germany|United Kingdom|India|all others", grow: "up {g}%", s: "The United States is 41% of the world market and grows fastest.", note: "Bars show the share of the world market; the growth on 2025 is at the right." },
};
function render(W: number, lang: Lang): string {
  const L = labels[lang], names = L.names.split("|"), top = say([L.s, L.note], W), narrow = W < 480;
  const left = narrow ? 118 : 158, right = W - (narrow ? 78 : 96), row = 30, y0 = top.bottom + 18, x = (v: number) => left + (v / 48) * (right - left);
  return svg(W, y0 + row * names.length + 6, `${L.s} ${L.note}`, top.svg,
    ...names.map((n, i) => {
      const y = y0 + row * i, mid = y + row / 2 + 4;
      return text(left - 8, mid, n, { "text-anchor": "end", "font-size": TYPE.small, class: "fig-t" }) +
        el("rect", { x: left, y: y + 5, width: x(SHARE[i]) - left, height: row - 10, fill: i === 7 ? C.ink3 : R.cash, "fill-opacity": i === 0 ? 1 : 0.45 }) +
        text(x(SHARE[i]) + 6, mid, `${SHARE[i]}%`, { "font-size": TYPE.small, "font-weight": 600, class: "fig-t" }) +
        text(W - 6, mid, L.grow.replace("{g}", GROWTH[i].toFixed(1)), { "text-anchor": "end", "font-size": TYPE.small, class: "fig-t-muted" });
    }),
    el("line", { x1: left, x2: left, y1: y0, y2: y0 + row * names.length, stroke: C.ink3, "stroke-width": 1 }));
}
export default defineFigure({ name: "market-size", title: { en: "The world market by country", zh: "全球市场的份额" }, labels, params: {}, render: (st, lang) => render(st.w, lang), describe: (_st, lang) => `${labels[lang].s} ${labels[lang].note}` });
