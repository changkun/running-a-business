// Practice 19: ten things that could happen to the repair firm, by likelihood in a year and
// loss, both on logarithmic scales, against the loss the firm can bear.
import { defineFigure, type Lang } from "bookkit/figures/types.ts";
import { el, labelWidth, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { frame, legend } from "bookkit/figures/lib/plot.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";

export const BEAR = 70_000;
// likelihood in %, loss, kind: 1 chosen, 2 insured, 0 other; label side.
export const RISKS: Array<[number, number, 0 | 1 | 2, "start" | "end"]> = [
  [10, 112_500, 1, "start"], [5, 91_500, 1, "end"], [1, 500_000, 2, "start"], [0.5, 300_000, 2, "start"], [3, 60_000, 1, "end"],
  [3, 40_000, 0, "end"], [5, 35_000, 0, "start"], [20, 25_000, 0, "start"], [10, 20_000, 0, "end"], [50, 4_000, 0, "end"],
];
const labels = {
  zh: { names: "最大客户破产|owner 不能工作|伤到人|火灾|冒充付款|挪用公司的钱|勒索软件|技工离职|零件停供|货车损坏", x: "一年里发生的可能（%）", y: "损失（千欧）", line: "能承受的损失，70,000 欧", chosen: "今年先处理", insured: "已投保", other: "其他", s: "十件事里有四件，发生一次就超过公司能承受的损失。", note: "两个坐标轴都是每走一格就成倍增加。" },
  en: { names: "largest customer fails|owner off work|injury|fire|fake payment|theft by staff|ransomware|technician leaves|parts run out|van damaged", x: "chance in a year (%)", y: "loss (€ thousand)", line: "the firm can bear €70,000", chosen: "dealt with this year", insured: "insured", other: "others", s: "Four of the ten would each cost more than the firm can bear.", note: "On both axes each step multiplies the value." },
};
const log = Math.log10;
function render(W: number, lang: Lang): string {
  const L = labels[lang], names = L.names.split("|"), top = say([L.s, L.note], W);
  const key = legend(4, top.bottom + 14, W - 8, [{ kind: "dot", color: R.loss, label: L.chosen }, { kind: "ring", color: R.cash, label: L.insured }, { kind: "dot", color: C.ink3, label: L.other }]);
  const ys = [3, 10, 30, 100, 300, 1000], xs = [0.5, 1, 2, 5, 10, 20, 50];
  const f = frame({ w: W, top: top.bottom + key.height + 20, height: W < 480 ? 280 : 300, yDomain: [log(3), log(1000)], xDomain: [log(0.35), log(70)], xTicks: false, yTitle: L.y, left: 48 });
  const yOf = (loss: number) => f.y(log(loss / 1000)), xOf = (p: number) => f.x(log(p)), yb = yOf(BEAR);
  return svg(W, f.bottom + 42, `${L.s} ${L.note}`, top.svg, key.svg,
    el("rect", { x: f.left, y: f.top, width: f.right - f.left, height: yb - f.top, fill: R.loss, "fill-opacity": 0.08 }),
    ...ys.map((v) => el("line", { x1: f.left, x2: f.right, y1: f.y(log(v)), y2: f.y(log(v)), stroke: C.rule, "stroke-width": 1, "stroke-opacity": 0.45 }) + text(f.left - 6, f.y(log(v)) + 4, v === 1000 ? "1,000" : v, { "text-anchor": "end", "font-size": TYPE.small, class: "fig-t-muted" })),
    el("line", { x1: f.left, x2: f.right, y1: f.bottom, y2: f.bottom, stroke: C.ink3 }),
    ...xs.map((v) => el("line", { x1: xOf(v), x2: xOf(v), y1: f.bottom, y2: f.bottom + 4, stroke: C.ink3 }) + text(xOf(v), f.bottom + 17, v, { "text-anchor": "middle", "font-size": TYPE.small, class: "fig-t-muted" })),
    el("line", { x1: f.left, x2: f.right, y1: yb, y2: yb, stroke: C.ink, "stroke-width": 1.4, "stroke-dasharray": "5 4" }), text(f.right - 4, yb + 16, L.line, { "text-anchor": "end", "font-size": TYPE.small, class: "fig-t-halo" }),
    ...RISKS.map(([p, loss, kind, side], i) => {
      const cx = xOf(p), cy = yOf(loss), color = kind === 1 ? R.loss : kind === 2 ? R.cash : C.ink3;
      // A name that would run out of the figure goes above or below its dot, to the right edge.
      const out = side === "start" && cx + 9 + labelWidth(names[i]) > W - 4;
      const at = out ? { x: W - 6, y: cy + (i === 0 ? -10 : 18), anchor: "end" } : { x: side === "start" ? cx + 9 : cx - 9, y: cy + 4, anchor: side };
      return el("circle", { cx, cy, r: 5, fill: kind === 2 ? C.paper : color, stroke: kind === 2 ? color : C.paper, "stroke-width": kind === 2 ? 2.2 : 1.6 }) +
        text(at.x, at.y, names[i], { "text-anchor": at.anchor, "font-size": TYPE.small, class: "fig-t-halo" });
    }),
    text((f.left + f.right) / 2, f.bottom + 34, L.x, { "text-anchor": "middle", "font-size": TYPE.small, fill: C.ink2 }),
    text(14, (f.top + f.bottom) / 2, L.y, { "text-anchor": "middle", "font-size": TYPE.small, fill: C.ink2, transform: `rotate(-90 14 ${(f.top + f.bottom) / 2})` }));
}
export default defineFigure({ name: "risk-loss-likelihood", title: { en: "Ten risks, by chance and loss", zh: "十件可能出的事" }, labels, params: {}, render: (st, lang) => render(st.w, lang), describe: (_st, lang) => `${labels[lang].s} ${labels[lang].note}` });
