// The five stages of a round of sales as bars, the share that moves on between them, and
// the hours each new customer takes.
import { defineFigure, type Lang, type State } from "bookkit/figures/types.ts";
import { el, labelWidth, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { fill, one } from "./lib/money.ts";
import { funnel, ROUND } from "../sim/funnel.ts";

type P = { interview: number; qualified: number; quote: number; close: number };
const labels = {
  zh: { stages: "联系|访谈|合格机会|报价|成交", s: "{n} 次联系得到 {c} 个客户，用 {h} 小时，每个客户 {p} 小时。", low: "转化率最低的一步" },
  en: { stages: "contacted|interviewed|qualified|quoted|signed", s: "{n} contacts bring {c} customers in {h} hours, {p} hours each.", low: "the lowest rate" },
};
const pct = (v: number) => `${Math.round(v * 100)}%`;
const count = (v: number) => (Math.abs(v - Math.round(v)) < 0.05 ? String(Math.round(v)) : one(v));
const sentence = (p: P, lang: Lang) => { const q = funnel(ROUND.contacts, p); return fill(labels[lang].s, { n: ROUND.contacts, c: count(q.stages[4]), h: Math.round(q.hours), p: one(q.perCustomer) }); };
function render(st: State<P>, lang: Lang): string {
  const W = st.w, L = labels[lang], p = st.p, q = funnel(ROUND.contacts, p), top = say([sentence(p, lang)], W), names = L.stages.split("|"), rates = [p.interview, p.qualified, p.quote, p.close];
  const left = Math.max(...names.map((s) => labelWidth(s))) + 14, full = W - left - 44, bar = 24, step = 46, y0 = top.bottom + 16, least = rates.indexOf(Math.min(...rates));
  return svg(W, y0 + 4 * step + bar + 8, sentence(p, lang), top.svg, ...q.stages.map((v, i) => {
    const y = y0 + i * step, w = Math.max(2, (full * v) / ROUND.contacts);
    return [text(left - 8, y + bar / 2 + 4, names[i], { "text-anchor": "end", "font-size": TYPE.body }), el("rect", { x: left, y, width: w, height: bar, rx: 3, fill: i === 4 ? R.gain : R.cash, "fill-opacity": i === 4 ? 0.9 : 0.55 }),
      text(left + w + 7, y + bar / 2 + 4, count(v), { "font-size": TYPE.body, class: "fig-t-strong" }),
      i < 4 ? text(left + 4, y + bar + 15, `↓ ${pct(rates[i])}${i === least ? (lang === "zh" ? "，" : ", ") + L.low : ""}`, { "font-size": TYPE.small, fill: i === least ? R.loss : C.ink2 }) : ""].join("");
  }));
}
const share = (en: string, zh: string, def: number, step = 0.05) => ({ kind: "range" as const, label: { en, zh }, min: step, max: 1, default: def, step, percent: true });
export default defineFigure({
  name: "sales-funnel",
  title: { en: "One round of sales", zh: "一轮销售的漏斗" },
  labels,
  params: {
    interview: share("Contact to interview", "联系到访谈", ROUND.rates.interview),
    qualified: share("Interview to qualified", "访谈到合格", ROUND.rates.qualified, 1 / 24),
    quote: share("Qualified to quote", "合格到报价", ROUND.rates.quote),
    close: share("Quote to signature", "报价到成交", ROUND.rates.close),
  },
  render: (st, lang) => render(st as State<P>, lang),
  describe: (st, lang) => sentence((st as State<P>).p, lang),
});
