// Case 6: the group's cash on the day of the filing, in three strongboxes under three
// factories. The bills wait at the box that is almost empty; the other two are locked.
import { defineFigure, type Lang } from "bookkit/figures/types.ts";
import { el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { bundle, factory, padlock, para, rect } from "./lib/scene-4.ts";
import { bundles, NORTHVOLT } from "../sim/scene-4.ts";

const labels = {
  zh: { s: "工资和货款要从第一个箱子里付，那里只剩两捆钱，约够一周。", note: "一捆是 1,500 万美元。另外两个箱子里的钱约是它的 20 倍，只能用于德国和加拿大的工厂。", site: "瑞典|德国|加拿大", box: "可用现金|德国项目公司|加拿大项目公司", sum: "约 3,000 万美元|约 3.75 亿美元|约 2.4 亿美元", use: "可以付瑞典工厂的工资和货款|专门用于德国工厂|专门用于加拿大工厂", bills: "工资|货款" },
  en: { s: "Wages and suppliers have to be paid from the first box, and it holds only two bundles of money, enough for about a week.", note: "One bundle is 15 million dollars. The other two boxes hold about 20 times as much, and only for the factories in Germany and Canada.", site: "Sweden|Germany|Canada", box: "Available cash|Project company in Germany|Project company in Canada", sum: "About $30 million|About $375 million|About $240 million", use: "Can pay wages and bills of the Swedish factory|Only for the German factory|Only for the Canadian factory", bills: "Wages|Bills" },
};
function render(W: number, lang: Lang): string {
  const L = labels[lang], top = say([L.s, L.note], W), split = (k: "site" | "box" | "sum" | "use" | "bills") => L[k].split("|"), narrow = W < 480;
  const gap = narrow ? 7 : 26, cw = (W - 8 - 2 * gap) / 3, fh = narrow ? 52 : 70, y0 = top.bottom + 10, ground = y0 + 18 + fh, boxY = ground + 26, bh = narrow ? 98 : 122, amounts = [NORTHVOLT.available, NORTHVOLT.germany, NORTHVOLT.canada];
  const nameLines = split("box").map((s) => para(0, 0, s, cw, { size: TYPE.body }).n), billH = 40, textY = boxY + bh + 26;
  let bottom = 0;
  const cols = amounts.map((v, i) => {
    const x = 4 + i * (cw + gap), mid = x + cw / 2, color = i ? C.ink3 : R.loss, fw = Math.min(cw, narrow ? 92 : 150), pad = 9, per = 5, uw = (cw - 2 * pad) / per, uh = (bh - pad - 22) / 5;
    const n = Math.round(bundles(v));
    const name = para(mid, textY, split("box")[i], cw, { size: TYPE.body, anchor: "middle", cls: "fig-t-strong" }), y1 = textY + Math.max(...nameLines) * 16, sum = para(mid, y1, split("sum")[i], cw + 40, { size: narrow ? TYPE.small : TYPE.body, anchor: "middle" }), use = para(mid, y1 + sum.h + 2, split("use")[i], cw, { anchor: "middle", cls: "fig-t-muted" });
    bottom = Math.max(bottom, y1 + sum.h + 2 + use.h);
    // The two bills waiting at the opening of the first box.
    const bw = Math.min(62, (cw - 14) / 2), bills = i ? "" : split("bills").map((s, k) => { const px = mid - bw - 3 + k * (bw + 6), py = boxY - 15; return rect(px, py, bw, billH, { fill: C.paper, stroke: R.loss, "stroke-width": 1.2 }) + text(px + bw / 2, py + 15, s, { "font-size": TYPE.small, "text-anchor": "middle" }) + [22, 28].map((d) => el("line", { x1: px + 7, x2: px + bw - 7, y1: py + d, y2: py + d, stroke: C.rule, "stroke-width": 0.9 })).join(""); }).join("");
    return [
      text(mid, y0 + 12, split("site")[i], { "font-size": TYPE.label, "text-anchor": "middle", class: "fig-t-strong" }),
      factory(mid - fw / 2, ground, fw, fh, C.ink2),
      rect(x, boxY, cw, bh, { rx: 6, fill: C.panel, stroke: color, "stroke-width": 3 }), rect(x + 12, boxY + bh + 1.5, 12, 5, { fill: color }), rect(x + cw - 24, boxY + bh + 1.5, 12, 5, { fill: color }),
      ...Array.from({ length: n }, (_v, k) => bundle(x + pad + (k % per) * uw + 1.5, boxY + bh - pad - (Math.floor(k / per) + 1) * uh + 1.5, uw - 3, uh - 3, R.cash)),
      i ? el("circle", { cx: mid, cy: boxY - 1, r: 17, fill: C.paper }) + padlock(mid - 9.5, boxY - 12, 19, C.ink2) : "",
      bills, name.svg, sum.svg, use.svg,
    ].join("");
  });
  return svg(W, bottom + 2, `${L.s} ${L.note}`, top.svg, el("line", { x1: 0, x2: W, y1: ground, y2: ground, stroke: C.ink3, "stroke-width": 1.2 }), ...cols);
}
export default defineFigure({ name: "northvolt-boxes", title: { en: "Three factories, three boxes of money", zh: "三家工厂和三个钱箱" }, labels, params: {}, render: (st, lang) => render(st.w, lang), describe: (_st, lang) => `${labels[lang].s} ${labels[lang].note}` });
