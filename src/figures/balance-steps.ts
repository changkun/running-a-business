// Groundwork: the first six transactions of a new company, as two bars of equal length:
// what it owns, and whom that belongs to.
import { defineFigure, type Lang, type State } from "bookkit/figures/types.ts";
import { el, labelWidth, svg, text } from "bookkit/figures/lib/svg.ts";
import { TYPE } from "bookkit/figures/lib/theme.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { euro, fill } from "./lib/money.ts";
import { SIX } from "../sim/ledger.ts";

type P = { step: number };
const labels = {
  zh: {
    cash: "现金", gear: "设备", debt: "负债", own: "权益", assets: "公司拥有的（资产）", whose: "属于谁（负债和权益）",
    s1: "1. 股东投入 50,000 欧。", s2: "2. 借款 20,000 欧。", s3: "3. 购买设备 6,000 欧。", s4: "4. 客户预付年费 1,200 欧。", s5: "5. 支付工资 4,000 欧。", s6: "6. 提供一个月服务，收入 100 欧。",
    sum: "资产 {a} 欧 = 负债 {d} 欧 + 权益 {o} 欧。",
  },
  en: {
    cash: "cash", gear: "equipment", debt: "liabilities", own: "equity", assets: "what the company owns (assets)", whose: "whom it belongs to (liabilities and equity)",
    s1: "1. The shareholders put in 50,000 euros.", s2: "2. The company borrows 20,000 euros.", s3: "3. It buys equipment for 6,000 euros.", s4: "4. A customer pays a year in advance, 1,200 euros.", s5: "5. It pays wages of 4,000 euros.", s6: "6. It provides one month of service: 100 euros of revenue.",
    sum: "Assets of {a} euros = liabilities of {d} euros + equity of {o} euros.",
  },
};
const lines = (p: P, lang: Lang): string[] => {
  const L = labels[lang], b = SIX[p.step - 1];
  return [L[`s${p.step}` as "s1"], fill(L.sum, { a: euro(b.cash + b.gear), d: euro(b.debt), o: euro(b.cash + b.gear - b.debt) })];
};
function render(st: State<P>, lang: Lang): string {
  const W = st.w, L = labels[lang], b = SIX[st.p.step - 1], top = say(lines(st.p, lang), W), out: string[] = [];
  const total = b.cash + b.gear, x = (v: number) => 4 + (v / 72_000) * (W - 8), H = 44;
  const bar = (y: number, name: string, parts: [string, number, string][]) => {
    out.push(text(4, y, name, { "font-size": TYPE.label }));
    let at = 0;
    for (const [label, v, color] of parts) {
      if (v <= 0) continue;
      const w = x(at + v) - x(at), s = `${label} ${euro(v)}`;
      out.push(el("rect", { x: x(at), y: y + 10, width: Math.max(1, w), height: H, fill: color, "fill-opacity": 0.24, stroke: color, "stroke-width": 1.4 }));
      // A label wider than its part stands below it, at the side where there is room.
      const left = at + v / 2 < total / 2;
      if (labelWidth(s) * (TYPE.body / 12) + 12 < w) out.push(text(x(at) + w / 2, y + 10 + H / 2 + 4, s, { "text-anchor": "middle", "font-size": TYPE.body }));
      else out.push(text(x(left ? at : at + v), y + 10 + H + 16, s, { "text-anchor": left ? "start" : "end", "font-size": TYPE.body }));
      at += v;
    }
  };
  const y0 = top.bottom + 24;
  bar(y0, L.assets, [[L.cash, b.cash, R.cash], [L.gear, b.gear, R.third]]);
  bar(y0 + 98, L.whose, [[L.debt, b.debt, R.loss], [L.own, total - b.debt, R.gain]]);
  return svg(W, y0 + 98 + 10 + H + 26, lines(st.p, lang).join(" "), top.svg, ...out);
}
export default defineFigure({
  name: "balance-steps",
  title: { en: "Six transactions, one equation", zh: "六笔交易，一个等式" },
  labels,
  params: { step: { kind: "range", label: { en: "Transaction", zh: "第几笔交易" }, min: 1, max: 6, default: 6, step: 1 } },
  render: (st, lang) => render(st as State<P>, lang),
  describe: (st, lang) => lines((st as State<P>).p, lang).join(" "),
});
