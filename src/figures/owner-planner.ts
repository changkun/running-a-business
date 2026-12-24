// Case 2: the 17 hours behind one paying customer, entered in the owner's planner. Two days
// and an hour, of which little went to the firm that paid.
import { defineFigure, type Lang } from "bookkit/figures/types.ts";
import { el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { fill } from "./lib/money.ts";
import { envelope, page, para, rect } from "./lib/scene-4.ts";
import { hoursPerCustomer } from "../sim/scene-4.ts";

const labels = {
  zh: { s: "得到一个付款的客户用了 {t} 小时，其中只有 {o}花在这个客户身上。", note: "按每天 8 小时排，要两天零一小时。绿色的时间给了付款的客户，灰色的给了没有付款的事务所。", days: "第 1 天|第 2 天|第 3 天", contact: "联系 {n} 家", short: "联系 {n} 家", interview: "访谈", quote: "报价", more: "报价，接前一天", moreShort: "报价，接前一天", paid: "给付款的客户", none: "给没有付款的事务所", full: "{h} 小时 {m} 分", time: "{h} 小时 {m} 分" },
  en: { s: "Winning one paying customer took {t} hours, and only {o} went to that customer.", note: "At 8 hours a day this fills two days and one hour. The green time went to the customer who paid, and the gray time to firms that did not.", days: "Day 1|Day 2|Day 3", contact: "Contact {n} firms", short: "{n} contacts", interview: "Interview", quote: "Quote", more: "Quote, continued", moreShort: "Quote (cont.)", paid: "For the customer who paid", none: "For firms that did not", full: "{h} hours {m} minutes", time: "{h} h {m} min" },
};
const clock = (v: number, s: string) => fill(s, { h: Math.floor(v + 1e-9), m: Math.round((v - Math.floor(v + 1e-9)) * 60) });
const texts = (lang: Lang) => { const L = labels[lang], q = hoursPerCustomer(); return [fill(L.s, { t: q.total, o: clock(q.own, L.full) }), L.note]; };
function render(W: number, lang: Lang): string {
  const L = labels[lang], q = hoursPerCustomer(), says = texts(lang), top = say(says, W), narrow = W < 480, m = 6, hoursW = narrow ? 14 : 22, y0 = top.bottom + 26, headH = 28, row = narrow ? 27 : 26, dw = (W - 2 * m - hoursW - 6) / 3, gx = m + hoursW, gy = y0 + headH, bottom = gy + 8 * row + 10;
  const block = (day: number, from: number, n: number, label: string, own: boolean, body = "") => {
    const x = gx + day * dw + 3, y = gy + from * row + 1.5, h = n * row - 3;
    return rect(x, y, dw - 6, h, { rx: 3, fill: own ? R.gain : C.ink3, "fill-opacity": own ? 0.3 : 0.16, stroke: own ? R.gain : C.ink3, "stroke-width": own ? 1.4 : 0.8 }) + para(x + 7, y + 16, label, dw - 16, { size: narrow ? TYPE.small : TYPE.body, cls: own ? "fig-t-strong" : "fig-t" }).svg + body;
  };
  // Thirty envelopes, one of them to the firm that paid.
  const per = narrow ? 5 : 6, ew = (dw - 22) / per, rows = q.contact / per, eh = (5 * row - 34) / rows;
  const letters = Array.from({ length: q.contact }, (_v, i) => { const last = i === q.contact - 1; return envelope(gx + 11 + (i % per) * ew + 1, gy + 26 + Math.floor(i / per) * eh + 1, Math.min(ew - 4, 24), Math.min(eh - 4, 15), last ? R.gain : C.ink3, last ? R.gain : C.paper, last ? 0.45 : 1); }).join("");
  const px = gx + dw + (dw - 24) / 2, nx = gx + 2 * dw + (narrow ? 11 : 24), note = (y: number, s: string, v: number, own: boolean) => { const p = para(nx, y, s, dw - (narrow ? 17 : 40), { size: narrow ? TYPE.small : TYPE.body }); return { svg: p.svg + text(nx, y + p.h + 3, clock(v, L.time), { "font-size": TYPE.label, fill: own ? R.gain : C.ink2, class: "fig-t-strong" }), end: y + p.h + 3 }; };
  const n1 = note(gy + 3 * row - 2, L.paid, q.own, true), n2 = note(n1.end + 28, L.none, q.others, false);
  return svg(W, bottom + 6, says.join(" "), top.svg,
    rect(m + 2, y0 + 3, W - 2 * m, bottom - y0, { rx: 4, fill: C.ink, "fill-opacity": 0.09 }), rect(m, y0, W - 2 * m, bottom - y0, { rx: 4, fill: C.paper, stroke: C.rule }),
    // The wire of the binding.
    ...Array.from({ length: Math.floor((W - 40) / 16) }, (_v, i) => { const x = 22 + i * ((W - 44) / (Math.floor((W - 40) / 16) - 1)); return el("circle", { cx: x, cy: y0 + 6, r: 2, fill: C.ink3 }) + el("path", { d: `M${x},${y0 + 6}c-5,-4 -4,-13 0,-13s4,6 1,11`, fill: "none", stroke: C.ink2, "stroke-width": 1.2 }); }),
    ...L.days.split("|").map((d, i) => text(gx + (i + 0.5) * dw, y0 + 23, d, { "font-size": TYPE.body, "text-anchor": "middle", class: "fig-t-strong" }) + (i ? el("line", { x1: gx + i * dw, x2: gx + i * dw, y1: y0 + 14, y2: bottom - 4, stroke: C.rule, "stroke-width": 0.8 }) : "")),
    ...Array.from({ length: 9 }, (_v, i) => el("line", { x1: m + 4, x2: W - m - 4, y1: gy + i * row, y2: gy + i * row, stroke: C.grid }) + (i < 8 ? text(gx - 5, gy + (i + 0.5) * row + 4, i + 1, { "font-size": TYPE.small, "text-anchor": "end", class: "fig-t-muted" }) : "")),
    block(0, 0, 5, fill(narrow ? L.short : L.contact, { n: q.contact }), false, letters), ...[5, 6, 7].map((h) => block(0, h, 1, L.interview, false)), ...[0, 1].map((h) => block(1, h, 1, L.interview, false)), block(1, 2, 1, L.interview, true), block(1, 3, 3, L.quote, false, page(px, gy + 3 * row + 26, 24, 32, C.ink3)), block(1, 6, 2, L.quote, true, page(px, gy + 6 * row + (narrow ? 20 : 16), 24, 30, R.gain)), block(2, 0, 1, narrow ? L.moreShort : L.more, true),
    // The totals, on a slip of paper stuck to the free part of the third day.
    rect(nx - (narrow ? 6 : 14) + 1.5, gy + 2 * row - 8 + 2.5, dw - (narrow ? 9 : 20), n2.end - gy - 2 * row + 20, { fill: C.ink, "fill-opacity": 0.1 }), rect(nx - (narrow ? 6 : 14), gy + 2 * row - 8, dw - (narrow ? 9 : 20), n2.end - gy - 2 * row + 20, { fill: C.panel, stroke: C.rule, "stroke-width": 0.8 }), n1.svg, n2.svg);
}
export default defineFigure({ name: "owner-planner", title: { en: "The hours behind one paying customer", zh: "一个付款的客户背后的时间" }, labels, params: {}, render: (st, lang) => render(st.w, lang), describe: (_st, lang) => texts(lang).join(" ") });
