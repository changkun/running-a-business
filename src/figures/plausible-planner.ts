// Case 8: a year planner from the first charge to a million dollars a year. Each month the
// chapter gives a number for holds the coins that came in, one for 1,000 dollars.
import { defineFigure, type Lang } from "bookkit/figures/types.ts";
import { el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { euro, fill } from "./lib/money.ts";
import { person } from "./lib/things.ts";
import { page, rect } from "./lib/scene-4.ts";
import { monthsBetween, PLAUSIBLE } from "../sim/scene-4.ts";

export const FIRST = "2019-5", PARTNER = "2020-3", ARTICLE = "2020-4", LAST = "2022-6";
const labels = {
  zh: { s: "收费九个月以后，每月只收到 {a} 美元。文章发表 {n} 个月以后，每月收到 {b} 美元。", note: "一枚硬币是每月 1,000 美元的收入，空心的不到 1,000 美元。没有硬币的月份，本章没有给出数字。", months: "1 月|2 月|3 月|4 月|5 月|6 月|7 月|8 月|9 月|10 月|11 月|12 月", article: "发表文章", partner: "合伙人" },
  en: { s: "Nine months after the first charge, only {a} dollars a month came in. After the article, it took {n} months to reach {b} dollars a month.", note: "One coin is 1,000 dollars of monthly revenue, and a hollow coin is less than that. This chapter gives no number for the months without coins.", months: "Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec", article: "Article", partner: "Partner" },
};
const texts = (lang: Lang) => { const L = labels[lang]; return [fill(L.s, { a: PLAUSIBLE["2020-2"], b: euro(PLAUSIBLE[LAST]), n: monthsBetween(ARTICLE, LAST) }), L.note]; };
function render(W: number, lang: Lang): string {
  const L = labels[lang], says = texts(lang), top = say(says, W), narrow = W < 480, months = L.months.split("|"), years = [2019, 2020, 2021, 2022];
  // Months run across on a desktop and down on a phone.
  const left = narrow ? 34 : 38, y0 = top.bottom + 24, cols = narrow ? 4 : 12, rows = narrow ? 12 : 4, cw = (W - left - 2) / cols, ch = narrow ? 48 : 69, d = narrow ? 4.7 : 4.8, per = Math.floor((cw - 5) / d);
  const cells = years.flatMap((y, yi) => months.map((_m, mi) => {
    const key = `${y}-${mi + 1}`, x = left + (narrow ? yi : mi) * cw, cy = y0 + (narrow ? mi : yi) * ch, v = PLAUSIBLE[key], outside = monthsBetween(FIRST, key) < 0 || monthsBetween(key, LAST) < 0, mid = x + cw / 2;
    const n = v ? Math.floor(v / 1000) : 0, x0 = x + (cw - Math.min(per, Math.max(1, n)) * d) / 2 + d / 2;
    const coin = (i: number) => el("circle", { cx: x0 + (i % per) * d, cy: cy + 18 + (Math.floor(i / per) + 0.5) * d, r: d / 2 - 0.35, fill: R.cash });
    const mark = key === ARTICLE || key === PARTNER, small = { "font-size": TYPE.small, "text-anchor": "middle" };
    return [
      rect(x, cy, cw, ch, { fill: outside ? C.ink3 : key === ARTICLE ? R.other : C.paper, "fill-opacity": outside ? 0.14 : key === ARTICLE ? 0.16 : 1, stroke: C.rule, "stroke-width": 0.7 }),
      v ? text(mid, cy + 12, euro(v), { ...small, class: "fig-t-strong" }) + Array.from({ length: n }, (_x, i) => coin(i)).join("") + (n ? "" : el("circle", { cx: mid, cy: cy + 18 + d / 2, r: d / 2 - 0.4, fill: C.paper, stroke: R.cash, "stroke-width": 0.9 })) : "",
      key === ARTICLE ? page(mid - 8, cy + (narrow ? 5 : 10), 16, 20, R.other) : "", key === PARTNER ? person(mid - 9, cy + (narrow ? 25 : 30), 19, C.ink2) + person(mid + 9, cy + (narrow ? 25 : 30), 19, R.other) : "",
      mark ? text(mid, cy + ch - (narrow ? 8 : 14), key === ARTICLE ? L.article : L.partner, small) : "",
    ].join("");
  }));
  const muted = { "font-size": TYPE.small, class: "fig-t-muted" }, strong = { "font-size": TYPE.body, class: "fig-t-strong" };
  return svg(W, y0 + rows * ch + 4, says.join(" "), top.svg, rect(narrow ? left : 0, y0 - 21, narrow ? W - left - 2 : W - 2, 21, { fill: C.panel, stroke: C.rule, "stroke-width": 0.7 }), rect(0, y0, left, rows * ch, { fill: C.panel, stroke: C.rule, "stroke-width": 0.7 }), ...cells,
    ...months.map((s, i) => (narrow ? text(left - 5, y0 + (i + 0.5) * ch + 4, s, { ...muted, "text-anchor": "end" }) : text(left + (i + 0.5) * cw, y0 - 7, s, { ...muted, "text-anchor": "middle" }))),
    ...years.map((s, i) => (narrow ? text(left + (i + 0.5) * cw, y0 - 7, s, { ...strong, "text-anchor": "middle" }) : text(left - 6, y0 + (i + 0.5) * ch + 4, s, { ...strong, "text-anchor": "end" }))));
}
export default defineFigure({ name: "plausible-planner", title: { en: "Monthly revenue on a year planner", zh: "画在年历上的月收入" }, labels, params: {}, render: (st, lang) => render(st.w, lang), describe: (_st, lang) => texts(lang).join(" ") });
