// Practice 3: the two channels of the four-week test as a customer meets them: an online talk
// with its forty listeners, and a search page with the ad and its 240 clicks.
import { defineFigure, type Lang } from "bookkit/figures/types.ts";
import { el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { person, table } from "./lib/things.ts";
import { block, key, paper } from "./lib/scene-1.ts";
import { ADS, TALK, perQualified } from "../sim/scene-1.ts";

const labels = {
  zh: {
    s: "讲座的 40 位听众里有 9 条合格线索，广告的 240 次点击里只有 3 条。", note: "页面没有写明只服务会计事务所。不合格的 11 条线索里，有 7 条是个人在找免费模板。",
    k: "合格线索|不合格的线索|没有留下联系方式", talk: "协会的线上讲座", host: "“每月少花一半时间催单”", hall: "40 位听众", web: "搜索广告", query: "免费模板", ad: "广告", title: "每月少花一半时间催单", miss: "页面没有写：只服务会计事务所", clicks: "240 次点击", tag: "每条合格线索 {n} 欧", limit: "上限 150 欧",
  },
  en: {
    s: "Of the 40 listeners at the talk, 9 became qualified leads. Of the 240 clicks on the ad, only 3 did.", note: "The page does not say that the software is only for accounting firms. Of the 11 leads that did not qualify, 7 were private persons looking for free templates.",
    k: "Qualified lead|Lead that did not qualify|Left no contact details", talk: "Online talk with the association", host: "“Spend half as much time chasing documents every month”", hall: "40 listeners", web: "Search ad", query: "free templates", ad: "Ad", title: "Spend half as much time chasing documents every month", miss: "Not on the page: only for accounting firms", clicks: "240 clicks", tag: "{n} euros per qualified lead", limit: "Limit: 150 euros",
  },
};
// The color of the i-th of `n` people when the leads are spread evenly among them.
function spread(n: number, leads: number, qualified: number): string[] {
  const at = Array.from({ length: leads }, (_v, i) => Math.floor(((i + 0.5) * n) / leads) + [0, 1, -1, 1, 0, -1, 1][i % 7]), good = new Set(Array.from({ length: qualified }, (_v, i) => Math.floor(((i + 0.5) * leads) / qualified)));
  return Array.from({ length: n }, (_v, i) => { const k = at.indexOf(i); return k < 0 ? C.ink3 : good.has(k) ? R.gain : R.other; });
}
// A window with its title bar; what is inside is drawn from `y + 24` on.
const screen = (x: number, y: number, w: number, h: number, t: string): string =>
  paper(x, y, w, h, 7) + el("path", { d: `M${x},${y + 24}v-17a7,7 0 0 1 7,-7h${w - 14}a7,7 0 0 1 7,7v17Z`, fill: C.grid }) + [0, 1, 2].map((i) => el("circle", { cx: x + 13 + i * 11, cy: y + 12, r: 3.4, fill: C.ink3, "fill-opacity": 0.6 })).join("") + text(x + 48, y + 16, t, { "font-size": TYPE.body, class: "fig-t-strong" });
// A price tag on a string, with the limit under it.
function priceTag(x: number, y: number, w: number, s: string, limit: string, color: string): string {
  return el("path", { d: `M${x + 14},${y}H${x + w}V${y + 40}H${x + 14}L${x},${y + 20}Z`, fill: C.paper, stroke: color, "stroke-width": 1.6 }) + el("circle", { cx: x + 14, cy: y + 20, r: 3, fill: C.panel, stroke: color, "stroke-width": 1.2 }) +
    text(x + 26, y + 17, s, { "font-size": TYPE.body, class: "fig-t-strong" }) + text(x + 26, y + 32, limit, { "font-size": TYPE.small, class: "fig-t-muted" });
}
function render(W: number, lang: Lang): string {
  const L = labels[lang], top = say([L.s, L.note], W), stack = W < 480, m = stack ? 8 : 16, gap = stack ? 14 : 18, sw = stack ? W - 2 * m : (W - 2 * m - gap) / 2, k = L.k.split("|");
  const legend = key(4, top.bottom + 14, W - 8, [{ c: R.gain, t: k[0] }, { c: R.other, t: k[1] }, { c: C.ink3, t: k[2], o: 0.45 }]), y0 = legend.bottom + 6, SH = 246, H = SH + 54;
  const at = (i: number) => (stack ? { x: m, y: y0 + m + i * (H + gap) } : { x: m + i * (sw + gap), y: y0 + m });
  // The talk: the speaker's picture above, the listeners below in five rows of eight.
  const a = at(0), px = a.x + 14, pw = sw - 28, stage = 70, cw = pw / 10, ch = 29;
  const talk = [
    screen(a.x, a.y, sw, SH, L.talk), el("rect", { x: px, y: a.y + 34, width: pw, height: stage, rx: 4, fill: C.panel, stroke: C.rule }), person(px + 36, a.y + 34 + stage, 54, R.cash),
    block(px + 74, a.y + 34 + (L.host.length > 20 ? 26 : 39), L.host, pw - 84, { cls: "fig-t-strong", lh: 17 }).svg, text(px, a.y + 122, L.hall, { "font-size": TYPE.small, class: "fig-t-muted" }),
    ...spread(TALK.reached, TALK.leads, TALK.qualified).map((c, i) => { const x = px + (i % 10) * cw, y = a.y + 129 + Math.floor(i / 10) * ch - 1; return el("rect", { x: x + 1, y, width: cw - 2, height: ch - 3, rx: 2, fill: C.panel }) + person(x + cw / 2, y + ch - 3, 21, c, c === C.ink3 ? 0.45 : 1); }),
  ];
  // The search page: the words typed, the ad, what it leaves out, and one dot for each click.
  const b = at(1), qx = b.x + 14, ad = block(qx, b.y + 88, L.title, pw, { size: TYPE.label, fill: C.c1, lh: 17 }), my = ad.bottom - 5, dots = 30, dg = pw / dots;
  const search = [
    screen(b.x, b.y, sw, SH, L.web), el("rect", { x: qx, y: b.y + 33, width: pw, height: 24, rx: 12, fill: C.paper, stroke: C.ink3 }), text(qx + 14, b.y + 49, L.query, { "font-size": TYPE.body, class: "fig-t" }),
    el("circle", { cx: qx + pw - 18, cy: b.y + 44, r: 5, fill: "none", stroke: C.ink2, "stroke-width": 1.6 }), el("path", { d: `M${qx + pw - 14.5},${b.y + 47.5}l5,5`, stroke: C.ink2, "stroke-width": 1.8 }),
    text(qx, b.y + 72, L.ad, { "font-size": TYPE.small, class: "fig-t-muted" }), ad.svg,
    el("rect", { x: qx, y: my, width: pw, height: 22, rx: 3, fill: "none", stroke: R.loss, "stroke-width": 1.4, "stroke-dasharray": "4 3" }), text(qx + 8, my + 15, L.miss, { "font-size": TYPE.small, fill: R.loss, class: "fig-t-strong" }),
    text(qx, b.y + 156, L.clicks, { "font-size": TYPE.small, class: "fig-t-muted" }),
    ...spread(ADS.reached, ADS.leads, ADS.qualified).map((c, i) => el("circle", { cx: qx + ((i % dots) + 0.5) * dg, cy: b.y + 168 + Math.floor(i / dots) * 9.4, r: c === C.ink3 ? 2.2 : 3.8, fill: c, "fill-opacity": c === C.ink3 ? 0.45 : 1 })),
  ];
  const tags = [TALK, ADS].map((c, i) => { const p = at(i), n = perQualified(c); return priceTag(p.x + 6, p.y + SH + 12, Math.min(sw - 12, 214), L.tag.replace("{n}", String(n)), L.limit, n <= 150 ? R.gain : R.loss); });
  const bottom = at(1).y + H + m - 4;
  return svg(W, bottom + 4, `${L.s} ${L.note}`, top.svg, legend.svg, table(y0, W, bottom - y0), ...talk, ...search, ...tags);
}
export default defineFigure({ name: "channel-scenes", title: { en: "A talk and a search ad, as customers meet them", zh: "客户在讲座上和在搜索页上看到什么" }, labels, params: {}, render: (st, lang) => render(st.w, lang), describe: (_st, lang) => `${labels[lang].s} ${labels[lang].note}` });
