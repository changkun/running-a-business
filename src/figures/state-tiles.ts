// Transfer 6: a map of the American states with one tile each. The same number of customers
// in every state reaches the threshold in some states and not in others, and paying by the
// year instead of by the month takes the states that count transactions off the map.
import { defineFigure, type Lang, type State } from "bookkit/figures/types.ts";
import { el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { euro, fill } from "./lib/money.ts";
import { para, paraHeight } from "./lib/scene-3.ts";
import { RULES, TILES, reached, yearIn, type Rule } from "../sim/scene-3.ts";

type P = { customers: number; pay: string };
const labels = {
  zh: {
    states: "佐治亚 GA、新泽西 NJ|伊利诺伊 IL|加利福尼亚 CA、得克萨斯 TX|纽约 NY|其他州|没有州销售税的五个州", rules: "100,000 美元，或 200 笔|100,000 美元|500,000 美元|超过 500,000 美元，并且超过 100 笔|多数是 100,000 美元，有些另看笔数，要逐州查清单|AK、DE、MT、NH、OR。其中只有阿拉斯加 AK 的地方政府可以自己收",
    now: "每个州一年：{s} 美元，{c} 笔", yes: "达到门槛", no: "没有达到", most: "多数达到", check: "金额没有达到",
    few: "每个州都有 {n} 个客户时，图上写明规则的六个州都没有达到门槛。", count: "每个州都有 {n} 个客户时，佐治亚和新泽西已经达到门槛，因为一年有 {c} 笔。", sum: "每个州都有 {n} 个客户时，一年销售 {s} 美元，多数州按金额就达到门槛。",
    note: "一格是一个州，假设软件每月 100 美元。", month: "改成按年付，看哪两格变了。", year: "改成按月付，笔数是现在的 12 倍。", big: "这时按月付和按年付，结果一样。",
  },
  en: {
    states: "Georgia GA, New Jersey NJ|Illinois IL|California CA, Texas TX|New York NY|Other states|Five states without the tax", rules: "$100,000, or 200 transactions|$100,000|$500,000|Over $500,000, and over 100 transactions|Mostly $100,000, some also count transactions; check the list|AK, DE, MT, NH, OR. Only Alaska, AK, lets local governments levy one",
    now: "Each state, one year: ${s}, {c} transactions", yes: "Reached", no: "Not reached", most: "Mostly reached", check: "Amount not reached",
    few: "With {n} customers in each state, none of the six states named here has reached its threshold.", count: "With {n} customers in each state, Georgia and New Jersey have reached the threshold, because there are {c} transactions a year.", sum: "With {n} customers in each state, yearly sales are {s} dollars, and most states have reached the threshold by amount.",
    note: "Each tile is a state, and the software is assumed to cost 100 dollars a month.", month: " Switch to annual payment and see which two tiles change.", year: " With monthly payment there are 12 times as many transactions.", big: " At this size, monthly and annual payment give the same result.",
  },
};
const sentences = (p: P, lang: Lang) => {
  const l = labels[lang], n = p.customers, monthly = p.pay !== "year", y = yearIn(n, monthly);
  return [fill(reached("amount", n, monthly) ? l.sum : reached("either", n, monthly) ? l.count : l.few, { n, c: euro(y.count), s: euro(y.sales) }).replace(/With 1 customers/, "With 1 customer"), l.note + (reached("amount", n, monthly) ? l.big : !monthly ? l.year : reached("either", n, monthly) ? l.month : "")];
};
const ORDER: Rule[] = ["either", "amount", "high", "both", "list", "none"];
function render(st: State<P>, lang: Lang): string {
  const W = st.w, l = labels[lang], n = st.p.customers, monthly = st.p.pay !== "year", y = yearIn(n, monthly), says = sentences(st.p, lang), top = say(says, W), wide = W >= 600, mapW = wide ? 414 : W, step = mapW / 12, s = step - 3, y0 = top.bottom + 14;
  const tiles = Object.entries(TILES).map(([name, [c, r]]) => {
    const rule = RULES[name] ?? "list", on = reached(rule, n, monthly), none = rule === "none", named = rule !== "list" && !none, x = c * step + 1, ty = y0 + r * step;
    return el("rect", { x, y: ty, width: s, height: s, rx: 3, fill: on ? R.loss : named || none ? C.paper : C.panel, "fill-opacity": on && !named ? 0.28 : 1, stroke: named ? (on ? R.loss : C.ink) : none ? C.ink3 : C.rule, "stroke-width": named ? 1.8 : 1, ...(none ? { "stroke-dasharray": "3 2.5" } : {}) }) +
      text(x + s / 2, ty + s / 2 + 4, name, { "font-size": wide ? TYPE.body : TYPE.small, "text-anchor": "middle", class: named ? "fig-t-strong" : none ? "fig-t-muted" : "fig-t", ...(on && named ? { fill: C.paper } : {}) });
  });
  const lx = wide ? mapW + 16 : 2, lw = W - lx - 2, states = l.states.split("|"), rules = l.rules.split("|");
  let ly = wide ? y0 : y0 + 8 * step + 12;
  const now = fill(l.now, { s: euro(y.sales), c: euro(y.count) }), list = [para(lx, ly, now, lw, { cls: "fig-t-strong" })];
  ly += paraHeight(now, lw, { cls: "fig-t-strong" }) + 9;
  ORDER.forEach((rule, i) => {
    const on = reached(rule, n, monthly), other = rule === "list", none = rule === "none", h = paraHeight(rules[i], lw - 24, { size: TYPE.small });
    list.push(el("rect", { x: lx + 1, y: ly + 1, width: 14, height: 14, rx: 2.5, fill: on ? R.loss : other ? C.panel : C.paper, "fill-opacity": on && other ? 0.28 : 1, stroke: other ? C.rule : none ? C.ink3 : on ? R.loss : C.ink, "stroke-width": other || none ? 1 : 1.8, ...(none ? { "stroke-dasharray": "3 2.5" } : {}) }),
      para(lx + 24, ly, states[i], lw - 24), para(lx + 24, ly + 16, rules[i], lw - 24, { size: TYPE.small, cls: "fig-t-muted" }), none ? "" : para(lx + 24, ly + 16 + h, on ? (other ? l.most : l.yes) : other ? l.check : l.no, lw - 24, { size: TYPE.small, cls: on ? "fig-t-strong" : "fig-t", ...(on ? { fill: R.loss } : {}) }));
    ly += 16 + h + (none ? 0 : 15) + 8;
  });
  return svg(W, Math.max(ly, y0 + 8 * step) + 4, says.join(" "), top.svg, ...tiles, ...list);
}
export default defineFigure({
  name: "state-tiles", title: { en: "Where the sales tax threshold is reached", zh: "哪些州达到了销售税的门槛" }, labels,
  params: {
    customers: { kind: "range", label: { en: "Customers in each state", zh: "每个州的客户数" }, min: 1, max: 120, default: 17, step: 1 },
    pay: { kind: "choice", label: { en: "Customers pay", zh: "怎样付钱" }, options: [{ value: "month", label: { en: "monthly", zh: "按月付" } }, { value: "year", label: { en: "annually", zh: "按年付" } }], default: "month", control: "buttons" },
  },
  render: (st, lang) => render(st as State<P>, lang), describe: (st, lang) => sentences((st as State<P>).p, lang).join(" "),
});
