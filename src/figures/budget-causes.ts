// Practice 13: from the budgeted loss to the actual one, step by step, by line of the
// statement or by cause. Two causes that hide each other are joined by a bracket.
import { defineFigure, type Lang, type State } from "bookkit/figures/types.ts";
import { el, labelWidth, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { linear } from "bookkit/figures/lib/scale.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { euro, fill } from "./lib/money.ts";
import { wrap } from "./lib/cards.ts";
import { ACTUAL, BUDGET, byCause, byLine, profit } from "../sim/budget.ts";

type P = { view: string };
const labels = {
  zh: {
    line: "收入|变动成本|获客费用|管理费用", cause: "客户少\u00a03\u00a0个|成交价低\u00a04\u00a0欧|单客变动成本高\u00a03\u00a0欧|新客户少\u00a04\u00a0个，少花的钱|每个新客户\u200b多花\u00a0190\u00a0欧|管理费用多\u00a0600\u00a0欧",
    from: "预算利润", to: "实际利润", sLine: "按总额看，获客费用只多了 {n} 欧，占预算的 7%，看起来不严重。", sCause: "按原因看，每个新客户贵了 190 欧，使利润少 {n} 欧。",
    nLine: "公司比预算多亏 {d} 欧。换成按原因看，能找到问题在哪里。", nCause: "新客户少，少花了 {m} 欧，把这个问题遮住了大半。", both: "合起来 {n}",
  },
  en: {
    line: "Revenue|Variable cost|Winning customers|Administration", cause: "3 fewer customers|Price 4 euros lower|Cost per customer 3 euros higher|4 fewer new customers|190 euros more for each new customer|600 euros more administration",
    from: "Budgeted profit", to: "Actual profit", sLine: "By line, winning customers cost only {n} euros more, 7% of the budget. It does not look serious.", sCause: "By cause, each new customer cost 190 euros more, which took {n} euros off profit.",
    nLine: "The company lost {d} euros more than budgeted. The view by cause shows where the problem is.", nCause: "Fewer new customers saved {m} euros, and that hid most of the problem.", both: "together {n}",
  },
};
const sentences = (p: P, lang: Lang) => {
  const L = labels[lang], c = byCause(), d = euro(profit(BUDGET) - profit(ACTUAL));
  return p.view === "line" ? [fill(L.sLine, { n: euro(-byLine()[2]) }), fill(L.nLine, { d })] : [fill(L.sCause, { n: euro(-c[4]) }), fill(L.nCause, { m: euro(c[3]) })];
};
function render(st: State<P>, lang: Lang): string {
  const W = st.w, L = labels[lang], cause = st.p.view !== "line", v = cause ? byCause() : byLine(), names = (cause ? L.cause : L.line).split("|"), says = sentences(st.p, lang), top = say(says, W);
  const narrow = W < 480, left = Math.min(narrow ? 128 : 250, Math.max(...`${L.cause}|${L.line}|${L.from}|${L.to}`.split("|").map((s) => labelWidth(s.replace(/\u200b/g, "")))) + 16), tail = cause && !narrow ? fill(L.both, { n: euro(v[3] + v[4]) }) : "", bracket = tail ? labelWidth(tail) * 1.05 + 26 : 0;
  // Profit itself on the axis, cut to the stretch between the best and the worst step.
  const start = profit(BUDGET), x = linear([start - 2600, start + 1500], [left + 46, W - 46 - bracket]), step = 34, bar = 20, y0 = top.bottom + 16;
  let at = start;
  const rows = v.map((d, i) => { const from = at; at += d; return { t: names[i], from, to: at, d }; });
  const label = (s: string, y: number, strong = false) => { const ls = wrap(s, left - 12, TYPE.body, strong); return ls.map((l, i) => text(left - 8, y + bar / 2 + 4 + (i - (ls.length - 1) / 2) * 14, l, { "text-anchor": "end", "font-size": TYPE.body, class: strong ? "fig-t-strong" : "fig-t" })).join(""); };
  const total = (s: string, amount: number, i: number) => { const y = y0 + i * step; return label(s, y, true) + el("line", { x1: x(amount), x2: x(amount), y1: y - 3, y2: y + bar + 3, stroke: R.cash, "stroke-width": 4 }) + text(x(amount) + (i ? 8 : -8), y + bar / 2 + 4, euro(amount), { "text-anchor": i ? "start" : "end", "font-size": TYPE.body, class: "fig-t-strong" }); };
  const n = rows.length + 1, key = 3;
  const joined = () => {
    const a = y0 + (key + 1) * step, b = a + step + bar, bx = x(start + 1246) + 52;
    return !tail ? "" : el("path", { d: `M${bx},${a}h6V${b}h-6`, fill: "none", stroke: C.ink2, "stroke-width": 1.3 }) + text(bx + 12, (a + b) / 2 + 4, tail, { "font-size": TYPE.body, class: "fig-t-strong" });
  };
  return svg(W, y0 + n * step + bar + 8, says.join(" "), top.svg,
    el("line", { x1: x(start), x2: x(start), y1: y0 + bar + 4, y2: y0 + n * step - 6, stroke: C.ink3, "stroke-dasharray": "2 3" }),
    total(L.from, start, 0),
    ...rows.map((q, i) => {
      const y = y0 + (i + 1) * step, x1 = Math.min(x(q.from), x(q.to)), w = Math.max(1.5, Math.abs(x(q.to) - x(q.from))), down = q.d < 0, hot = cause && (i === key || i === key + 1);
      return label(q.t, y) + el("rect", { x: x1, y, width: w, height: bar, rx: 2, fill: down ? R.loss : R.gain, "fill-opacity": hot ? 0.85 : 0.42 }) +
        text(down ? x1 - 5 : x1 + w + 5, y + bar / 2 + 4, down ? euro(q.d) : `+${euro(q.d)}`, { "text-anchor": down ? "end" : "start", "font-size": TYPE.body, class: "fig-t-halo" }) +
        el("line", { x1: x(q.to), x2: x(q.to), y1: y + bar, y2: y + step, stroke: C.ink3, "stroke-dasharray": "2 2" });
    }),
    cause ? joined() : "", total(L.to, profit(ACTUAL), n));
}
export default defineFigure({
  name: "budget-causes",
  title: { en: "From the budgeted to the actual profit", zh: "从预算利润到实际利润" },
  labels,
  params: { view: { kind: "choice", label: { en: "Show", zh: "怎样看" }, options: [{ value: "cause", label: { en: "by cause", zh: "按原因" } }, { value: "line", label: { en: "by line", zh: "按总额" } }], default: "cause", control: "buttons" } },
  render: (st, lang) => render(st as State<P>, lang),
  describe: (st, lang) => sentences((st as State<P>).p, lang).join(" "),
});
