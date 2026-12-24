// Practice 6: the wall for the next three months. A card is as tall as its development hours,
// so the wall shows what fits, and what the large customer's request would push out.
import { defineFigure, type Lang, type State } from "bookkit/figures/types.ts";
import { el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { table } from "./lib/things.ts";
import { block, paper } from "./lib/scene-1.ts";
import { CHOSEN, RESERVE, STOPPED, WALL, sum } from "../sim/scene-1.ts";

type P = { answer: string };
const labels = {
  zh: {
    sNo: "四项功能用 180 小时，剩下 120 小时留给维护和估计不准的部分。", nNo: "卡片越高，开发时间越长。大客户的要求要 150 小时，占三个月的一半，而且只有这一家要，所以贴在停止清单上。",
    sYes: "答应大客户以后要做 330 小时，超过三个月的 300 小时，也没有留下维护的时间。", nYes: "自动核对至少推迟六周才能开始。横线以下的工作三个月内做不完。",
    wall: "今后三个月，300 小时", short: "今后三个月，300 小时", stop: "停止清单", month: "第 {n} 个月", end: "满 300 小时", h: "{h} 小时",
    todo: "自动核对缺少的单据|客户拍照上传|短信提醒|每月进度表", keep: "留给维护|留给估计不准的部分", no: "装在大客户自己的服务器上，三级审批|连接记账系统|邮件换颜色",
    who: "没有客户提出，省的是公司自己的时间", why: "只有一家要。三家以上提出，并愿意付开发费，再考虑|两家遇到，先用导出文件代替", moved: "移到墙上",
  },
  en: {
    sNo: "The four features take 180 hours, and 120 hours are kept for maintenance and for estimates that turn out wrong.", nNo: "The taller a card, the longer it takes to develop. The large customer’s request takes 150 hours, half of the three months, and only this firm wants it, so it hangs on the stop list.",
    sYes: "With the large customer’s request there are 330 hours of work, more than the 300 hours of three months, and no time is left for maintenance.", nYes: "Automatic checking starts at least six weeks later. The work below the line does not fit into the three months.",
    wall: "Next three months, 300 hours", short: "Next three months", stop: "Stop list", month: "Month {n}", end: "300 hours used", h: "{h} hours",
    todo: "Check for missing documents|Photo upload|Text reminders|Progress table", keep: "Kept for maintenance|Kept for wrong estimates", no: "Run on the large customer’s own server, three levels of approval|Connection to the bookkeeping system|Email colors",
    who: "No customer asked for it. It saves the company’s own time", why: "Only one firm wants it. Think again if three or more ask and pay for the development|Two firms have the problem. Use an export file for now", moved: "Moved to the wall",
  },
};
const says = (p: P, lang: Lang) => { const L = labels[lang]; return p.answer === "yes" ? [L.sYes, L.nYes] : [L.sNo, L.nNo]; };
function render(st: State<P>, lang: Lang): string {
  const W = st.w, L = labels[lang], yes = st.p.answer === "yes", two = says(st.p, lang), top = say(two, W), narrow = W < 480, k = 1.5, m = narrow ? 6 : 14, gut = narrow ? 0 : 58, gap = narrow ? 8 : 24, cw = (W - 2 * m - gut - gap) / 2;
  const y0 = top.bottom + 12, yc = y0 + 34, ax = m + gut, bx = ax + cw + gap, todo = L.todo.split("|"), keep = L.keep.split("|"), no = L.no.split("|"), why = L.why.split("|"), hrs = (h: number) => L.h.replace("{h}", String(h));
  // One card: a pinned paper as tall as its hours. A short card holds one line only.
  const card = (x: number, y: number, h: number, name: string, color: string, note = "") => {
    const H = h * k - 3, out = [paper(x, y, cw, H), el("rect", { x: x + 1, y: y + 1, width: cw - 2, height: H - 2, fill: color, "fill-opacity": 0.13 })];
    if (H < 40) return out.join("") + text(x + 8, y + H / 2 + 4, name, { "font-size": TYPE.small, class: "fig-t-strong" }) + text(x + cw - 8, y + H / 2 + 4, narrow ? String(h) : hrs(h), { "text-anchor": "end", "font-size": TYPE.small, class: "fig-t" });
    const t = block(x + 8, y + 26, name, cw - 16, { size: narrow ? TYPE.body : TYPE.label, cls: "fig-t-strong", lh: 16 }), n = text(x + 8, t.bottom, hrs(h), { "font-size": TYPE.body, class: "fig-t" });
    return out.join("") + el("circle", { cx: x + cw / 2, cy: y + 7, r: 3.4, fill: color }) + t.svg + n + (note ? block(x + 8, t.bottom + 18, note, cw - 16, { size: TYPE.small, cls: "fig-t-muted", lh: 14 }).svg : "");
  };
  const tasks = [...(yes ? [{ h: STOPPED[0], n: no[0], c: R.loss, w: "" }] : []), ...CHOSEN.map((h, i) => ({ h, n: todo[i], c: R.gain, w: i ? "" : L.who })), ...(yes ? [] : RESERVE.map((h, i) => ({ h, n: keep[i], c: C.ink3, w: "" })))];
  let y = yc;
  const wall = tasks.map((q) => { const s = card(ax, y, q.h, q.n, q.c, q.w); y += q.h * k; return s; });
  y = yc;
  const stop = STOPPED.map((h, i) => {
    const gone = yes && i === 0, s = gone ? el("rect", { x: bx, y, width: cw, height: h * k - 3, rx: 2, fill: "none", stroke: R.loss, "stroke-width": 1.4, "stroke-dasharray": "5 4" }) + text(bx + cw / 2, y + (h * k) / 2, L.moved, { "text-anchor": "middle", "font-size": TYPE.body, fill: R.loss, class: "fig-t-strong" }) : card(bx, y, h, no[i], R.loss, why[i] ?? "");
    y += h * k + 8;
    return s;
  });
  const full = yc + WALL * k, bottom = yc + (sum(CHOSEN) + STOPPED[0]) * k + 12;
  const months = narrow ? [] : [0, 1, 2].map((i) => el("line", { x1: m, x2: ax - 6, y1: yc + i * 100 * k, y2: yc + i * 100 * k, stroke: C.ink3, "stroke-width": 0.8 }) + text(m, yc + i * 100 * k + 15, L.month.replace("{n}", String(i + 1)), { "font-size": TYPE.small, class: "fig-t-muted" }));
  return svg(W, bottom + 4, two.join(" "), top.svg, table(y0, W, bottom - y0), text(ax, y0 + 22, narrow ? L.short : L.wall, { "font-size": narrow ? TYPE.body : TYPE.label, class: "fig-t-strong" }), text(bx, y0 + 22, L.stop, { "font-size": narrow ? TYPE.body : TYPE.label, class: "fig-t-strong" }), ...months, el("line", { x1: m - 3, x2: ax + cw + 6, y1: full, y2: full, stroke: yes ? R.loss : C.ink2, "stroke-width": 2 }), ...wall, ...stop,
    // What no longer fits into the three months.
    yes ? el("rect", { x: ax, y: full, width: cw, height: (sum(CHOSEN) + STOPPED[0] - WALL) * k - 3, fill: R.loss, "fill-opacity": 0.2 }) : "", text(ax + cw + 10, full + 4, L.end, { "font-size": TYPE.small, class: "fig-t-strong", fill: yes ? R.loss : undefined }));
}
export default defineFigure({
  name: "card-wall", title: { en: "The wall of features and the stop list", zh: "功能墙和停止清单" }, labels,
  params: { answer: { kind: "choice", label: { en: "The large customer’s request", zh: "大客户的要求" }, options: [{ value: "no", label: { en: "decline", zh: "不答应" } }, { value: "yes", label: { en: "accept", zh: "答应" } }], default: "no", control: "buttons" } },
  render: (st, lang) => render(st as State<P>, lang), describe: (st, lang) => says((st as State<P>).p, lang).join(" "),
});
