// Principles 9, step 4: the office and the customer's home, cut open. The owner sees the
// number of repairs on the day; the check in the home is never seen, and the repeat
// repairs that show its absence arrive weeks later.
import { defineFigure, type Lang, type State } from "bookkit/figures/types.ts";
import { el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { euro, fill } from "./lib/money.ts";
import { person } from "./lib/things.ts";
import { para, paraHeight } from "./lib/scene-3.ts";
import { PAY, month } from "../sim/scene-3.ts";

type P = { pay: string };
const labels = {
  zh: {
    office: "办公室：owner 看得到", home: "客户家里：owner 看不到", board: "本月修理", times: "{n} 次", day: "当天就知道", later: "几周以后", repeats: "返修 {n} 次",
    job: "这次上门", fix: "修好空调", check: "检查 12 分钟", done: "做了", skipped: "没做", end: "月底",
    sum: "毛利 {m} − 返修 {r} − 奖金 {b} = 公司剩下 {l} 欧",
    fixed: "发固定工资，技师没有理由多花 12 分钟检查，每月返修 18 次。", each: "每修一次加 10 欧，办公室里的数字多了 40%，公司每月却少了 700 欧。", both: "返修一次再扣 40 欧，技师就会去检查，公司每月剩 4,400 欧。",
    note: "墙的一边是 owner 看得到的，另一边是他看不到的。换一种付钱的办法，看两边怎样变。",
  },
  en: {
    office: "Office: the owner sees this", home: "Customer’s home: the owner does not", board: "Repairs this month", times: "{n}", day: "Known the same day", later: "Weeks later", repeats: "{n} repeat repairs",
    job: "This visit", fix: "Repair done", check: "12 minutes of checks", done: "Done", skipped: "Skipped", end: "Month end",
    sum: "Margin {m} − repeats {r} − bonus {b} = {l} euros left",
    fixed: "On a fixed wage the technician has no reason to spend 12 more minutes on checks, and 18 repairs a month have to be repeated.", each: "With 10 euros more for each repair, the number in the office rises by 40%, and the company has 700 euros less a month.", both: "When each repeat repair also costs 40 euros of the bonus, the technician does the checks, and the company keeps 4,400 euros a month.",
    note: "One side of the wall is what the owner sees, the other is what the owner does not see. Change the way of paying and watch both sides.",
  },
};
const H = 178;
type L = (typeof labels)["zh"];
const room = (x: number, y: number, w: number, title: string, dark: boolean) => el("rect", { x, y, width: w, height: H, fill: dark ? C.panel : C.paper, stroke: C.ink2, "stroke-width": 1.4 }) + text(x + 12, y + 19, title, { "font-size": TYPE.body, class: "fig-t-strong" });
function office(x: number, y: number, w: number, k: string, l: L): string {
  const p = PAY[k], bw = 138, cx = x + w - 14 - bw, desk = y + H - 40;
  return [
    room(x, y, w, l.office, false),
    // The board: the number known on the day.
    el("rect", { x: x + 14, y: y + 32, width: bw, height: 86, rx: 2, fill: C.paper, stroke: C.ink2, "stroke-width": 2.5 }),
    para(x + 24, y + 41, l.board, bw - 14, { size: TYPE.small, cls: "fig-t-muted" }),
    text(x + 24, y + 82, fill(l.times, { n: p.repairs }), { "font-size": 25, class: "fig-t-strong", ...(k === "each" ? { fill: R.gain } : {}) }),
    para(x + 24, y + 96, l.day, bw - 14, { size: TYPE.small }),
    el("rect", { x: x + 14 + bw * 0.3, y: y + 119, width: bw * 0.4, height: 4, fill: C.ink3 }),
    // The wall calendar: what arrives weeks later.
    el("rect", { x: cx, y: y + 32, width: bw, height: 50, rx: 3, fill: C.paper, stroke: C.ink3 }), el("rect", { x: cx, y: y + 32, width: bw, height: 19, rx: 3, fill: R.loss, "fill-opacity": 0.25 }),
    ...[0.25, 0.75].map((f) => el("line", { x1: cx + bw * f, x2: cx + bw * f, y1: y + 28, y2: y + 36, stroke: C.ink2, "stroke-width": 2 })),
    text(cx + bw / 2, y + 46, l.later, { "font-size": TYPE.small, "text-anchor": "middle", class: "fig-t" }),
    text(cx + bw / 2, y + 71, fill(l.repeats, { n: p.repeats }), { "font-size": TYPE.label, "text-anchor": "middle", class: "fig-t-strong" }),
    // The owner at a desk with a telephone.
    person(cx + bw * 0.56, desk, 50, C.ink2, 0.85),
    el("rect", { x: cx - 6, y: desk, width: bw + 6, height: 6, fill: C.ink3 }), ...[cx, cx + bw - 10].map((lx) => el("rect", { x: lx, y: desk + 6, width: 5, height: H - (desk - y) - 7, fill: C.ink3 })),
    el("path", { d: `M${cx + 8},${desk}v-8q10,-6 20,0v8ZM${cx + 4},${desk - 9}q14,-10 28,0v-4q-14,-9 -28,0Z`, fill: C.ink2 }),
  ].join("");
}
function home(x: number, y: number, w: number, k: string, l: L): string {
  const p = PAY[k], floor = y + H - 2, pw = 148, px = x + w - 14 - pw, clock = { x: x + 138, y: y + 54, r: 17 }, a = (72 * Math.PI) / 180;
  const box = (yy: number, on: boolean) => el("rect", { x: px + 10, y: yy, width: 12, height: 12, rx: 2, fill: "none", stroke: on ? R.gain : R.loss, "stroke-width": 1.5 }) + el("path", { d: on ? `M${px + 12.5},${yy + 6}l3,3.5l5,-7` : `M${px + 13},${yy + 3}l6,6m0,-6l-6,6`, fill: "none", stroke: on ? R.gain : R.loss, "stroke-width": 1.8 });
  return [
    room(x, y, w, l.home, true),
    // The air conditioner on the wall and the technician below it.
    el("rect", { x: x + 18, y: y + 36, width: 86, height: 32, rx: 5, fill: C.paper, stroke: C.ink2, "stroke-width": 1.2 }), ...[0, 1, 2].map((i) => el("line", { x1: x + 26, x2: x + 96, y1: y + 54 + i * 4, y2: y + 54 + i * 4, stroke: C.ink3 })),
    ...[28, 54, 80].map((d) => el("path", { d: `M${x + 6 + d},${y + 73}q4,5 0,10q-4,5 0,10`, fill: "none", stroke: R.cash, "stroke-width": 1.4, "stroke-opacity": 0.8 })),
    person(x + 62, floor, 72, R.other, 0.9),
    el("path", { d: `M${x + 104},${floor}v-20h36v20ZM${x + 114},${floor - 20}v-6h16v6`, fill: C.paper, stroke: C.ink2, "stroke-width": 1.3 }),
    // Twelve minutes on the clock, filled when they are used.
    el("circle", { cx: clock.x, cy: clock.y, r: clock.r, fill: C.paper, stroke: C.ink2, "stroke-width": 1.4 }),
    el("path", { d: `M${clock.x},${clock.y}v${-clock.r + 2}A${clock.r - 2},${clock.r - 2} 0 0 1 ${clock.x + (clock.r - 2) * Math.sin(a)},${clock.y - (clock.r - 2) * Math.cos(a)}Z`, fill: p.checked ? R.gain : "none", "fill-opacity": 0.5, stroke: p.checked ? R.gain : R.loss, "stroke-width": 1.2, "stroke-dasharray": p.checked ? "" : "2 2" }),
    // The clipboard of the visit.
    el("rect", { x: px, y: y + 32, width: pw, height: 118, rx: 4, fill: C.paper, stroke: C.ink3, "stroke-width": 1.4 }), el("rect", { x: px + pw / 2 - 16, y: y + 27, width: 32, height: 9, rx: 2, fill: C.ink3 }),
    para(px + 10, y + 43, l.job, pw - 16, { size: TYPE.small, cls: "fig-t-muted" }),
    box(y + 64, true), para(px + 28, y + 64, l.fix, pw - 34),
    box(y + 90, p.checked), para(px + 28, y + 90, l.check, pw - 34),
    para(px + 28, y + 93 + paraHeight(l.check, pw - 34), p.checked ? l.done : l.skipped, pw - 34, { cls: "fig-t-strong", fill: p.checked ? R.gain : R.loss }),
  ].join("");
}
function render(st: State<P>, lang: Lang): string {
  const W = st.w, l = labels[lang], k = st.p.pay, says = [l[k as "fixed"], l.note], top = say(says, W), stack = W < 560, y = top.bottom + 12, wall = 12, w = stack ? W - 2 : (W - 2 - wall) / 2, m = month(PAY[k]);
  const hx = stack ? 1 : 1 + w + wall, hy = stack ? y + H + wall : y, foot = hy + H + 14;
  const sum = fill(l.sum, { m: euro(m.margin), r: euro(m.repeats), b: euro(m.bonus), l: euro(m.left) }), narrow = W < 480, fh = narrow ? 30 + paraHeight(sum, W - 24, { cls: "fig-t-strong", lh: 18 }) : 32;
  return svg(W, foot + fh + 6, says.join(" "), top.svg,
    stack ? el("rect", { x: 1, y: y + H, width: w, height: wall, fill: C.ink3 }) : el("rect", { x: 1 + w, y, width: wall, height: H, fill: C.ink3 }),
    office(1, y, w, k, l), home(hx, hy, w, k, l),
    el("rect", { x: 1, y: foot, width: W - 2, height: fh, rx: 3, fill: C.paper, stroke: C.rule }),
    text(12, foot + 20, l.end, { "font-size": TYPE.body, class: "fig-t-muted" }),
    narrow ? para(12, foot + 26, sum, W - 24, { cls: "fig-t-strong", lh: 18 }) : text(W - 12, foot + 20, sum, { "font-size": TYPE.label, "text-anchor": "end", class: "fig-t-strong" }));
}
export default defineFigure({
  name: "repair-visit", title: { en: "What the owner sees of a repair", zh: "一次维修，owner 看到多少" }, labels,
  params: { pay: { kind: "choice", label: { en: "Pay", zh: "怎样付钱" }, options: [{ value: "fixed", label: { en: "fixed wage", zh: "固定工资" } }, { value: "each", label: { en: "€10 per repair", zh: "每次加 10 欧" } }, { value: "both", label: { en: "€10 per repair, −€40 per repeat", zh: "加 10 欧，返修扣 40 欧" } }], default: "each", control: "buttons" } },
  render: (st, lang) => render(st as State<P>, lang), describe: (st, lang) => { const l = labels[lang]; return `${l[(st as State<P>).p.pay as "fixed"]} ${l.note}`; },
});
