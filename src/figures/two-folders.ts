// Case 3: the folders for Sweden and Germany on the owner's desk. Each holds what was tried
// and the standard written beforehand; in the Swedish one the third place stays empty.
import { defineFigure, type Lang } from "bookkit/figures/types.ts";
import { el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { fill } from "./lib/money.ts";
import { person, table } from "./lib/things.ts";
import { measure } from "./lib/cards.ts";
import { envelope, page, para, rect } from "./lib/scene-4.ts";
import { GERMANY, SWEDEN } from "../sim/scene-4.ts";

const labels = {
  zh: { s: "瑞典联系 60 家，得到 2 家付费试用，标准是 3 家。德国访谈 5 家，4 家有问题，标准是 4 家。", note: "虚线以下是事先写下的标准和决定，空着的位置是瑞典缺少的第三家。", se: "瑞典", de: "德国", seWay: "可以直接写信给公司", deWay: "没有同意，不能发推销邮件", none: "{n} 家没有接受访谈", other: "{n} 家没有催单的问题", yes: "{n} 家有问题，其中 {m} 家付费试用", by: "一位介绍人", talk: "访谈 {n} 家，{m} 家有问题", seRule: "标准：至少 3 家付费试用", deRule: "标准：至少 4 家有问题", stop: "不再找新客户", go: "写一份预算" },
  en: { s: "Sweden: 60 firms contacted and 2 paid trials, where the standard was 3. Germany: 5 firms interviewed and 4 with the problem, where the standard was 4.", note: "Below the dashed line are the standard written beforehand and the decision. The empty place is the third trial missing in Sweden.", se: "Sweden", de: "Germany", seWay: "Companies may be emailed directly", deWay: "No sales emails without consent", none: "{n} gave no interview", other: "{n} had no problem with reminders", yes: "{n} had the problem, {m} paid for a trial", by: "One contact", talk: "{n} interviews, {m} had the problem", seRule: "Standard: at least 3 paid trials", deRule: "Standard: at least 4 with the problem", stop: "Stop new selling", go: "Write a budget" },
};
function render(W: number, lang: Lang): string {
  const L = labels[lang], top = say([L.s, L.note], W), narrow = W < 620, m = narrow ? 8 : 16, gap = narrow ? 0 : 18, fw = narrow ? W - 2 * m : (W - 2 * m - gap) / 2, tab = 22, body = 262, desk = top.bottom + 12, s = SWEDEN, g = GERMANY;
  const folder = (x: number, y: number, name: string, way: string, allowed: boolean, content: string, rule: string, slots: string, verdict: string, color: string) => {
    const tw = 96, d = `M${x},${y + 8}q0,-8 8,-8h${tw - 16}q6,0 9,8l6,${tab - 8}H${x + fw - 6}q6,0 6,6V${y + tab + body}H${x}Z`, ix = x + 10, iw = fw - 20, iy = y + tab + 10, ih = body - 20, ry = iy + ih - 74, vw = measure(verdict, TYPE.body, true) + 18;
    return [
      el("path", { d, transform: "translate(2 3)", fill: C.ink, "fill-opacity": 0.09 }), el("path", { d, fill: C.paper }), el("path", { d, fill: C.c4, "fill-opacity": 0.22, stroke: C.c4, "stroke-width": 1.2 }),
      text(x + 14, y + 17, name, { "font-size": TYPE.label, class: "fig-t-strong" }),
      rect(ix, iy, iw, ih, { fill: C.paper, stroke: C.rule, "stroke-width": 0.8 }),
      envelope(ix + 10, iy + 9, 21, 14, C.ink2), allowed ? "" : el("line", { x1: ix + 7, x2: ix + 34, y1: iy + 25, y2: iy + 7, stroke: R.loss, "stroke-width": 2.2 }),
      text(ix + 41, iy + 20, way, { "font-size": TYPE.body, class: "fig-t" }),
      content,
      el("line", { x1: ix, x2: ix + iw, y1: ry, y2: ry, stroke: C.ink3, "stroke-dasharray": "4 3" }),
      text(ix + 10, ry + 19, rule, { "font-size": TYPE.body, class: "fig-t-strong" }), slots,
      rect(ix + iw - vw - 9, ry + 32, vw, 26, { rx: 4, fill: C.paper, stroke: color, "stroke-width": 1.8 }), text(ix + iw - vw / 2 - 9, ry + 49, verdict, { "font-size": TYPE.body, "text-anchor": "middle", fill: color, class: "fig-t-strong" }),
    ].join("");
  };
  const ax = m, ay = desk + m, bx = narrow ? m : m + fw + gap, by = narrow ? ay + tab + body + 16 : ay, bottom = by + tab + body + m, iyA = ay + tab + 10, iyB = by + tab + 10, ryA = iyA + body - 94, ryB = iyB + body - 94;
  // Sweden: sixty envelopes, twelve in a row, by what came back.
  const inner = fw - 40, ew = inner / 12, eh = 16, kind = (i: number) => (i < s.trials ? 3 : i < s.problem ? 2 : i < s.interviewed ? 1 : 0), ink = [C.ink3, C.ink2, R.other, R.gain], tint = [C.paper, C.ink3, R.other, R.gain], op = [1, 0.45, 0.5, 0.75];
  const one = (x: number, y: number, k: number, w = Math.min(20, ew - 4)) => rect(x, y, w, 12, { rx: 1.2, fill: C.paper }) + envelope(x, y, w, 12, ink[k], tint[k], op[k]);
  const key = (y: number, ks: number[], str: string) => ks.map((k, i) => one(ax + 20 + i * 21, y - 10, k, 17)).join("") + text(ax + 20 + 46, y, str, { "font-size": TYPE.small, class: "fig-t" });
  const letters = Array.from({ length: s.contacted }, (_v, i) => one(ax + 20 + (i % 12) * ew, iyA + 33 + Math.floor(i / 12) * eh, kind(i))).join("") + key(iyA + 124, [0], fill(L.none, { n: s.contacted - s.interviewed })) + key(iyA + 141, [1], fill(L.other, { n: s.interviewed - s.problem })) + key(iyA + 158, [2, 3], fill(L.yes, { n: s.problem, m: s.trials }));
  const trials = Array.from({ length: s.needed }, (_v, i) => { const x = ax + 21 + i * 32, y = ryA + 29; return i < s.trials ? page(x, y, 23, 32, R.gain) : rect(x, y, 23, 32, { fill: "none", stroke: R.loss, "stroke-width": 1.5, "stroke-dasharray": "4 3" }); }).join("");
  // Germany: one contact, and the five firms introduced by that person.
  const px = bx + 58, py = iyB + 112, step = (fw - 172) / 4, fx = (i: number) => bx + 126 + i * step;
  const people = [
    ...Array.from({ length: g.interviewed }, (_v, i) => el("path", { d: `M${px},${py - 48}Q${(px + fx(i)) / 2},${py - 84} ${fx(i)},${py - 39}`, fill: "none", stroke: C.ink3, "stroke-width": 1, "stroke-dasharray": "2 3" })),
    person(px, py, 42, C.ink2), ...Array.from({ length: g.interviewed }, (_v, i) => person(fx(i), py, 34, i < g.problem ? R.gain : C.ink3, i < g.problem ? 0.9 : 0.4)),
    text(px, py + 17, L.by, { "font-size": TYPE.small, "text-anchor": "middle" }), para((fx(0) + fx(4)) / 2 - 2, py + 17, fill(L.talk, { n: g.interviewed, m: g.problem }), fw - 118, { anchor: "middle" }).svg,
  ].join("");
  const ticks = Array.from({ length: g.needed }, (_v, i) => { const x = bx + 21 + i * 29, y = ryB + 33; return rect(x, y, 22, 22, { rx: 3, fill: R.gain, "fill-opacity": 0.2, stroke: R.gain, "stroke-width": 1.3 }) + el("path", { d: `M${x + 5},${y + 11}l4.5,5l8,-10`, fill: "none", stroke: R.gain, "stroke-width": 2.2 }); }).join("");
  return svg(W, bottom + 4, `${L.s} ${L.note}`, top.svg, table(desk, W, bottom - desk),
    folder(ax, ay, L.se, L.seWay, true, letters, L.seRule, trials, L.stop, R.loss), folder(bx, by, L.de, L.deWay, false, people, L.deRule, ticks, L.go, R.gain));
}
export default defineFigure({ name: "two-folders", title: { en: "The folders for Sweden and Germany", zh: "瑞典和德国两个文件夹" }, labels, params: {}, render: (st, lang) => render(st.w, lang), describe: (_st, lang) => `${labels[lang].s} ${labels[lang].note}` });
