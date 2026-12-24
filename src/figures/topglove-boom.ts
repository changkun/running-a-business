// Case 10: revenue as bars and profit after tax as a line, with the decision to expand and
// the time the new lines would have been ready.
import { defineFigure, type Lang } from "bookkit/figures/types.ts";
import { el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { curve, dots, frame, frameAxes, legend } from "bookkit/figures/lib/plot.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";

export const YEARS = [2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026], REVENUE = [4801, 7237, 16361, 5572, 2257, 2514, 3493, 4230], PROFIT = [368, 1789, 7824, 282, -886, -21, 123, 308];
const labels = {
  zh: { x: "年度，到 8 月底结束", y: "亿林吉特", rev: "收入", profit: "税后利润", decide: "决定扩产", ready: "新生产线完工", s: "收入两年内从 48 亿增加到 164 亿林吉特，再过两年只剩 23 亿。", note: "决定时价格正在上升，按工期完工时价格已经回落。" },
  en: { x: "fiscal year, to the end of August", y: "RM billion", rev: "revenue", profit: "profit after tax", decide: "decision to expand", ready: "new lines ready", s: "Revenue rose from RM4.8bn to RM16.4bn in two years and was RM2.3bn two years later.", note: "The decision came while prices rose; the lines would be ready after they had fallen." },
};
// The numbers are in millions of ringgit; the axis reads 亿 in Chinese and billions in English.
const scaled = (unit: number) => (v: number) => `${v < 0 ? "−" : ""}${Math.round(Math.abs(v) / unit)}`;
function render(W: number, lang: Lang): string {
  const L = labels[lang], yFormat = scaled(lang === "zh" ? 100 : 1000), top = say([L.s, L.note], W), key = legend(4, top.bottom + 14, W - 8, [{ kind: "band", color: R.cash, label: L.rev }, { kind: "line", color: R.loss, label: L.profit }]);
  const f = frame({ w: W, top: top.bottom + key.height + 44, height: 230, yDomain: [-2000, 18000], xDomain: [2018.4, 2026.6], xTicks: false, yTitle: L.y, yFormat });
  // A fiscal year ends in August: 1 October 2020 lies just after the end of 2020, mid-2022 just before the end of 2022.
  const at = (x: number, s: string, up: number) => el("line", { x1: f.x(x), x2: f.x(x), y1: f.top - 6 - up, y2: f.bottom, stroke: C.ink, "stroke-width": 1.4, "stroke-dasharray": "4 3" }) + text(f.x(x) + 5, f.top - 2 - up, s, { "font-size": TYPE.small, class: "fig-t-halo" });
  const half = (f.x(1) - f.x(0)) * 0.34;
  return svg(W, f.bottom + 42, `${L.s} ${L.note}`, top.svg, key.svg, frameAxes(f, { yTitle: L.y, xTicks: false, yFormat }),
    ...YEARS.map((y, i) => el("rect", { x: f.x(y) - half, y: f.y(REVENUE[i]), width: 2 * half, height: f.y(0) - f.y(REVENUE[i]), fill: R.cash, "fill-opacity": 0.45 }) + text(f.x(y), f.bottom + 17, W < 480 ? `’${String(y).slice(2)}` : y, { "text-anchor": "middle", "font-size": TYPE.small, class: "fig-t-muted" })),
    el("line", { x1: f.left, x2: f.right, y1: f.y(0), y2: f.y(0), stroke: C.ink, "stroke-width": 1.2 }),
    at(2020.62, L.decide, 18), at(2022.35, L.ready, 0),
    curve(f, YEARS, PROFIT, { stroke: R.loss, "stroke-width": 2.4 }), dots(f, YEARS.map((y, i) => [y, PROFIT[i]]), { fill: R.loss }),
    text((f.left + f.right) / 2, f.bottom + 34, L.x, { "text-anchor": "middle", "font-size": TYPE.small, fill: C.ink2 }));
}
export default defineFigure({ name: "topglove-boom", title: { en: "Top Glove's boom", zh: "Top Glove 的高峰" }, labels, params: {}, render: (st, lang) => render(st.w, lang), describe: (_st, lang) => `${labels[lang].s} ${labels[lang].note}` });
