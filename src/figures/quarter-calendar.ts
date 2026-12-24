// Practice 15: a wall calendar with three months on it. Every payment of the first quarter is
// circled on its day, the company's own date five working days earlier has a dashed ring,
// and the amounts are written under each month.
import { defineFigure, type Lang } from "bookkit/figures/types.ts";
import { el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { euro, fill } from "./lib/money.ts";
import { table } from "./lib/things.ts";
import { para } from "./lib/scene-2.ts";
import { DUES, type Tax, daysIn, monthTotal, ownDate, weekday } from "../sim/scene-2.ts";

const COLOR: Record<Tax, string> = { monthly: R.cash, social: R.other, trade: R.gain, corporate: R.loss };
const labels = {
  zh: { months: "2027 年 1 月|2027 年 2 月|2027 年 3 月", days: "一|二|三|四|五|六|日", monthly: "增值税、工资税", social: "社会保险", trade: "营业税", corporate: "公司所得税", day: "{d} 日", total: "本月", s: "3 月 10 日一天要付三种税，共 4,709 欧。2 月有三个付款日，相隔都不到十天。", note: "实心圆是付款日，虚线圈是自己的日期，早五个工作日。月历下面是要付的数，欧。" },
  en: { months: "January 2027|February 2027|March 2027", days: "M|T|W|T|F|S|S", monthly: "Value added tax, payroll tax", social: "Social security", trade: "Trade tax", corporate: "Corporate income tax", day: "{d}", total: "This month", s: "Three taxes, 4,709 euros in all, are due on one day, March 10. February has three payment days, each less than ten days after the last.", note: "A filled circle is a payment day. A dashed ring is the company’s own date, five working days earlier. The amounts in euros are written under each month." },
};
function render(W: number, lang: Lang): string {
  const L = labels[lang], top = say([L.s, L.note], W), narrow = W < 480, names = L.months.split("|"), days = L.days.split("|");
  const m0 = narrow ? 8 : 14, gap = narrow ? 12 : 10, y0 = top.bottom + 12, ind = lang === "zh" ? 33 : 24, mw = narrow ? W - 2 * m0 : (W - 2 * m0 - 2 * gap) / 3, cell = (mw - 20) / 7, ch = narrow ? 23 : 25, pad = 10;
  const own = DUES.map((q) => ownDate(q.m, q.d));
  // The lines under a month: day, item, amount. A day with two entries is written once.
  const lines = (m: number) => DUES.filter((q) => q.m === m).map((q) => ({ q, label: q.items.map((t, i) => (i && lang === "en" ? L[t].toLowerCase() : L[t])).join(lang === "zh" ? "、" : ", ") }));
  const month = (i: number, x: number, y: number, h: number) => {
    const m = i + 1, first = weekday(m, 1), rows = narrow ? Math.ceil((first + daysIn(m)) / 7) : 5, out: string[] = [];
    const gridY = y + 50, at = (d: number) => ({ cx: x + pad + ((first + d - 1) % 7 + 0.5) * cell, cy: gridY + (Math.floor((first + d - 1) / 7) + 0.5) * ch });
    out.push(el("rect", { x: x + 2, y: y + 3, width: mw, height: h, fill: C.ink, "fill-opacity": 0.09 }), el("rect", { x, y, width: mw, height: h, fill: C.paper, stroke: C.rule }));
    out.push(el("rect", { x, y, width: mw, height: 26, fill: C.ink2, "fill-opacity": 0.16 }));
    // The wire binding along the top edge.
    for (let k = 0; k < 9; k++) out.push(el("line", { x1: x + ((k + 0.5) * mw) / 9, x2: x + ((k + 0.5) * mw) / 9, y1: y - 5, y2: y + 4, stroke: C.ink3, "stroke-width": 2 }));
    out.push(text(x + mw / 2, y + 18, names[i], { "font-size": TYPE.label, "text-anchor": "middle", class: "fig-t-strong" }));
    days.forEach((d, k) => out.push(text(x + pad + (k + 0.5) * cell, y + 43, d, { "font-size": TYPE.small, "text-anchor": "middle", class: "fig-t-muted" })));
    for (let d = 1; d <= daysIn(m); d++) {
      const p = at(d), due = DUES.find((q) => q.m === m && q.d === d), prep = own.some((q) => q.m === m && q.d === d), r = narrow ? 10 : 10.5;
      if (due) {
        out.push(el("circle", { cx: p.cx, cy: p.cy, r, fill: COLOR[due.items[0]] }));
        if (due.items[1]) out.push(el("path", { d: `M${p.cx},${p.cy - r}a${r},${r} 0 0 1 0,${2 * r}Z`, fill: COLOR[due.items[1]] }));
      } else if (prep) out.push(el("circle", { cx: p.cx, cy: p.cy, r, fill: "none", stroke: C.ink2, "stroke-width": 1.2, "stroke-dasharray": "2.5 2.5" }));
      out.push(text(p.cx, p.cy + 4, d, { "font-size": TYPE.body, "text-anchor": "middle", ...(due ? { fill: C.paper, "font-weight": 700 } : { class: (first + d - 1) % 7 > 4 ? "fig-t-muted" : "fig-t" }) }));
    }
    let yy = gridY + rows * ch + 10;
    out.push(el("line", { x1: x + pad, x2: x + mw - pad, y1: yy, y2: yy, stroke: C.rule }));
    yy += 18;
    for (const { q, label } of lines(m)) {
      const p = para(x + pad + ind, yy, label, mw - 2 * pad - ind - 36, { size: TYPE.small, lh: 15 });
      out.push(text(x + pad, yy, fill(L.day, { d: q.d }), { "font-size": TYPE.small, class: "fig-t-strong" }), p.svg, text(x + mw - pad, yy, euro(q.amount), { "font-size": TYPE.small, "text-anchor": "end", class: "fig-t" }));
      yy = p.bottom + 17;
    }
    return { svg: out.join(""), end: yy };
  };
  const total = (i: number, x: number, y: number) => el("line", { x1: x + pad, x2: x + mw - pad, y1: y - 14, y2: y - 14, stroke: C.ink3, "stroke-width": 0.8 }) + text(x + pad, y, L.total, { "font-size": TYPE.small, class: "fig-t-strong" }) + text(x + mw - pad, y, euro(monthTotal(i + 1)), { "font-size": TYPE.body, "text-anchor": "end", class: "fig-t-strong" });
  const out: string[] = [];
  let y = y0 + 16, bottom = y;
  if (narrow) for (let i = 0; i < 3; i++) { const h = month(i, m0, y, 0).end - y + 14; out.push(month(i, m0, y, h).svg, total(i, m0, y + h - 9)); y += h + gap + 6; bottom = y - 4; }
  else {
    const h = Math.max(...[0, 1, 2].map((i) => month(i, 0, y, 0).end)) - y + 14;
    for (let i = 0; i < 3; i++) { const x = m0 + i * (mw + gap); out.push(month(i, x, y, h).svg, total(i, x, y + h - 9)); }
    bottom = y + h + 14;
  }
  return svg(W, bottom + 4, `${L.s} ${L.note}`, top.svg, table(y0, W, bottom - y0), ...out);
}
export default defineFigure({ name: "quarter-calendar", title: { en: "The first quarter on a wall calendar", zh: "挂历上的第一季度" }, labels, params: {}, render: (st, lang) => render(st.w, lang), describe: (_st, lang) => `${labels[lang].s} ${labels[lang].note}` });
