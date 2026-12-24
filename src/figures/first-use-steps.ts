// Practice 7: the fourth firm's way from signature to first use, step by step, before and
// after the change. The numbers in the bars are the steps of the chapter's table.
import { defineFigure, type Lang } from "bookkit/figures/types.ts";
import { el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { legend } from "bookkit/figures/lib/plot.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { fill } from "./lib/money.ts";

export const BEFORE = [7, 9, 4, 1, 5, 2, 2], AFTER = [0, 1, 2, 1, 0, 0, 2], OURS = 3;
const sum = (a: number[]) => a.reduce((x, y) => x + y, 0);
const labels = {
  zh: { was: "原来", now: "改后", total: "{n} 天", wait: "等待", ours: "我方设置和导入", x: "签约后的天数", s: "从签约到首次使用，从 {a} 天减到 {b} 天。", note: "条里的数字是上表的步骤。改后等待少了，我方工作的那一步没有变。" },
  en: { was: "before", now: "after", total: "{n} days", wait: "waiting", ours: "our set-up and import", x: "days since signature", s: "From signature to first use: {a} days became {b}.", note: "The numbers in the bars are the steps of the table. The waiting shrank; the step we work on is the same." },
};
function render(W: number, lang: Lang): string {
  const L = labels[lang], s = fill(L.s, { a: sum(BEFORE), b: sum(AFTER) }), top = say([s, L.note], W);
  const key = legend(4, top.bottom + 14, W - 8, [{ kind: "band", color: R.other, label: L.wait, opacity: 0.35 }, { kind: "band", color: R.cash, label: L.ours, opacity: 1 }]);
  const left = lang === "zh" ? 40 : 50, right = W - 52, x = (d: number) => left + (d / 30) * (right - left), h = 34, y0 = top.bottom + key.height + 26;
  const bar = (steps: number[], y: number, name: string) => {
    let at = 0;
    return text(left - 8, y + h / 2 + 4, name, { "text-anchor": "end", "font-size": TYPE.small, class: "fig-t" }) + steps.map((d, i) => {
      if (!d) return "";
      const a = x(at), b = x((at += d));
      return el("rect", { x: a, y, width: b - a, height: h, fill: i === OURS ? R.cash : R.other, "fill-opacity": i === OURS ? 1 : 0.35, stroke: C.paper, "stroke-width": 1.5 }) +
        text((a + b) / 2, y + h / 2 + 4, i + 1, { "text-anchor": "middle", "font-size": TYPE.small, "font-weight": 600, fill: i === OURS ? C.paper : C.ink });
    }).join("") + text(x(at) + 6, y + h / 2 + 4, fill(L.total, { n: at }), { "font-size": TYPE.small, class: "fig-t" });
  };
  const yA = y0 + 2 * h + 24;
  return svg(W, yA + 40, `${s} ${L.note}`, top.svg, key.svg, bar(BEFORE, y0, L.was), bar(AFTER, y0 + h + 14, L.now),
    el("line", { x1: left, x2: right, y1: yA, y2: yA, stroke: C.rule }),
    ...[0, 5, 10, 15, 20, 25, 30].map((d) => el("line", { x1: x(d), x2: x(d), y1: yA, y2: yA + 4, stroke: C.ink3 }) + text(x(d), yA + 17, d, { "text-anchor": "middle", "font-size": TYPE.small, class: "fig-t-muted" })),
    text((left + right) / 2, yA + 34, L.x, { "text-anchor": "middle", "font-size": TYPE.small, fill: C.ink2 }));
}
export default defineFigure({ name: "first-use-steps", title: { en: "From signature to first use", zh: "从签约到首次使用" }, labels, params: {}, render: (st, lang) => render(st.w, lang), describe: (_st, lang) => `${fill(labels[lang].s, { a: sum(BEFORE), b: sum(AFTER) })} ${labels[lang].note}` });
