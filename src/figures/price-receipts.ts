// Practice 2: one price on two receipts, what the customer has left of the saving and what
// the company has left after its costs. Both are above zero only between 108 and 142 euros.
import { defineFigure, type Lang, type State } from "bookkit/figures/types.ts";
import { svg } from "bookkit/figures/lib/svg.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { euro, fill } from "./lib/money.ts";
import { pair } from "./lib/things.ts";

type P = { price: number };
export const SAVING = 0.8 * 190, SWITCH = 10, VARIABLE = 30, REPLACE = 28, FIXED = 50;
export const customerLeft = (p: number) => SAVING - SWITCH - p, companyLeft = (p: number) => p - VARIABLE - REPLACE - FIXED;
const labels = {
  zh: { c: "客户每月的账", cf: "会计事务所", cs: "欧，只有八成把握时", k: "你每月的账", kf: "软件公司", ks: "欧，共 400 个客户，平均每个", save: "省下的人工，190 的八成", sw: "更换的花费", pay: "付软件费", get: "收到软件费", v: "变动成本", r: "补回流失的客户", f: "分摊的固定成本", left: "剩下", both: "每月 {p} 欧，客户剩 {c} 欧，公司剩 {k} 欧，两边都合算。", dear: "每月 {p} 欧，客户要倒贴 {c} 欧，不会买。", cheap: "每月 {p} 欧，公司在每个客户身上亏 {k} 欧。", even: "每月 {p} 欧，有一边刚好什么也不剩。", note: "拖动价格，看两张账单的最后一行。108 到 142 欧之间，两边都有剩。" },
  en: { c: "The customer’s month", cf: "Accounting firm", cs: "euros, when 80% sure it works", k: "Your month", kf: "Software company", ks: "euros for each of 400 customers", save: "Work saved, 80% of 190", sw: "Cost of switching", pay: "Pays for the software", get: "Received for the software", v: "Variable cost", r: "Replacing lost customers", f: "Share of fixed cost", left: "Left", both: "At {p} euros a month the customer keeps {c} euros and the company {k} euros. It pays for both.", dear: "At {p} euros a month the customer loses {c} euros and will not buy.", cheap: "At {p} euros a month the company loses {k} euros on each customer.", even: "At {p} euros a month one side is left with nothing.", note: "Move the price and watch the last line of each receipt. Between 108 and 142 euros both sides have something left." },
};
const sentence = (p: number, lang: Lang) => {
  const L = labels[lang], c = customerLeft(p), k = companyLeft(p);
  return fill(c < 0 ? L.dear : k < 0 ? L.cheap : c === 0 || k === 0 ? L.even : L.both, { p: euro(p), c: euro(Math.abs(c)), k: euro(Math.abs(k)) });
};
function render(st: State<P>, lang: Lang): string {
  const W = st.w, L = labels[lang], p = st.p.price, c = customerLeft(p), k = companyLeft(p), top = say([sentence(p, lang), L.note], W), tint = (v: number) => (v < 0 ? R.loss : R.gain);
  const q = pair(W, top.bottom + 12,
    { from: L.cf, head: L.c, sub: L.cs, torn: true, rows: [{ l: L.save, r: `+${euro(SAVING)}` }, { l: L.sw, r: euro(-SWITCH) }, { l: L.pay, r: euro(-p), tint: R.cash }, { l: L.left, r: euro(c), strong: true, rule: true, tint: tint(c) }] },
    { from: L.kf, head: L.k, sub: L.ks, torn: true, rows: [{ l: L.get, r: `+${euro(p)}`, tint: R.cash }, { l: L.v, r: euro(-VARIABLE) }, { l: L.r, r: euro(-REPLACE) }, { l: L.f, r: euro(-FIXED) }, { l: L.left, r: euro(k), strong: true, rule: true, tint: tint(k) }] }, W < 480);
  return svg(W, q.bottom + 4, `${sentence(p, lang)} ${L.note}`, top.svg, q.svg);
}
export default defineFigure({
  name: "price-receipts", title: { en: "One price, two receipts", zh: "一个价格，两张账单" }, labels,
  params: { price: { kind: "range", label: { en: "Price a month (€)", zh: "每月价格（欧）" }, min: 80, max: 180, default: 120, step: 2 } },
  render: (st, lang) => render(st as State<P>, lang), describe: (st, lang) => sentence((st as State<P>).p.price, lang),
});
