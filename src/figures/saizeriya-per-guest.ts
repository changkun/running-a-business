// Case 9: what a guest leaves after the food, and the other costs each guest carries, in
// the Japanese restaurants. Yen per guest, from the company's results divided by guests.
import { defineFigure, type Lang } from "bookkit/figures/types.ts";
import { el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { curve, dots, frame, frameAxes, legend } from "bookkit/figures/lib/plot.ts";
import { bandPath } from "bookkit/figures/lib/svg.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";

export const YEARS = [2022, 2023, 2024, 2025, 2026], GROSS = [482, 455, 451, 457, 445], OTHER = [498, 465, 435, 432, 420], RESULT = [-16, -10, 15, 25, 25];
const labels = {
  zh: { x: "年度", y: "每位客人（日元）", gross: "毛利", other: "分担的其他费用", s: "每位客人的毛利少了 37 日元，分担的其他费用少了 78 日元。", note: "2022 年度亏 16 日元，2026 年度赚 25 日元。" },
  en: { x: "fiscal year", y: "yen per guest", gross: "left after food", other: "share of the other costs", s: "What a guest leaves after food fell by 37 yen, the other costs per guest by 78.", note: "A loss of 16 yen per guest in 2022, a profit of 25 in 2026." },
};
function render(W: number, lang: Lang): string {
  const L = labels[lang], top = say([L.s, L.note], W), key = legend(4, top.bottom + 14, W - 8, [{ kind: "line", color: R.gain, label: L.gross }, { kind: "line", color: R.loss, label: L.other }]);
  const f = frame({ w: W, top: top.bottom + key.height + 20, height: 230, yDomain: [400, 520], xDomain: [2021.7, 2026.3], xTicks: false, yTitle: L.y });
  // The lines cross between 2023 and 2024.
  const t = (OTHER[1] - GROSS[1]) / (OTHER[1] - GROSS[1] + GROSS[2] - OTHER[2]), cx = 2023 + t, cy = GROSS[1] + t * (GROSS[2] - GROSS[1]);
  const area = (xs: number[], hi: number[], lo: number[], fill: string) => el("path", { d: bandPath(xs.map((x, i) => [f.x(x), f.y(hi[i])]), xs.map((x, i) => [f.x(x), f.y(lo[i])])), fill, "fill-opacity": 0.2, stroke: "none" });
  return svg(W, f.bottom + 42, `${L.s} ${L.note}`, top.svg, key.svg, frameAxes(f, { yTitle: L.y, xTicks: false }),
    area([2022, 2023, cx], [OTHER[0], OTHER[1], cy], [GROSS[0], GROSS[1], cy], R.loss), area([cx, 2024, 2025, 2026], [cy, ...GROSS.slice(2)], [cy, ...OTHER.slice(2)], R.gain),
    curve(f, YEARS, OTHER, { stroke: R.loss, "stroke-width": 2.4 }), curve(f, YEARS, GROSS, { stroke: R.gain, "stroke-width": 2.4 }),
    dots(f, YEARS.map((y, i) => [y, OTHER[i]]), { fill: R.loss }), dots(f, YEARS.map((y, i) => [y, GROSS[i]]), { fill: R.gain }),
    ...YEARS.map((y, i) => [text(f.x(y), f.y(GROSS[i]) + (GROSS[i] > OTHER[i] ? -10 : 18), GROSS[i], { "text-anchor": "middle", "font-size": TYPE.small, class: "fig-t-halo" }), text(f.x(y), f.y(OTHER[i]) + (OTHER[i] > GROSS[i] ? -10 : 18), OTHER[i], { "text-anchor": "middle", "font-size": TYPE.small, class: "fig-t-halo" }), text(f.x(y), f.bottom + 17, y, { "text-anchor": "middle", "font-size": TYPE.small, class: "fig-t-muted" })].join("")),
    text((f.left + f.right) / 2, f.bottom + 34, L.x, { "text-anchor": "middle", "font-size": TYPE.small, fill: C.ink2 }));
}
export default defineFigure({ name: "saizeriya-per-guest", title: { en: "The account of one guest", zh: "每位客人的账" }, labels, params: {}, render: (st, lang) => render(st.w, lang), describe: (_st, lang) => `${labels[lang].s} ${labels[lang].note}` });
