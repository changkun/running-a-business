// Transfer 10: the invoice to a customer in Brazil beside the three payments it makes, so
// that 1,000 dollars arrive.
import { defineFigure, type Lang } from "bookkit/figures/types.ts";
import { svg } from "bookkit/figures/lib/svg.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { pair } from "./lib/things.ts";

export const NET = 1000, GROSS = NET / 0.85, WITHHELD = GROSS - NET, CIDE = GROSS * 0.1;
const usd = (v: number) => `${v < 0 ? "−" : ""}${Math.abs(v).toFixed(2).replace(/\B(?=(\d{3})+\.)/g, ",")}`;
const labels = {
  zh: { a: "你开的发票", af: "你的公司", as: "美元", item: "软件订阅，一年", wh: "客户代扣所得税 15%", got: "你收到", b: "客户的付款记录", bf: "巴西客户的银行", bs: "美元，三笔付款", you: "付给你", tax: "付给税务机关，所得税", cide: "付给税务机关，CIDE", all: "客户一共付出", s: "你收到 1,000 美元，客户付出 1,294 美元。", note: "两笔税由客户交给巴西税务机关，发票上看不到 CIDE。" },
  en: { a: "Your invoice", af: "Your company", as: "US dollars", item: "Software, one year", wh: "Income tax withheld, 15%", got: "You receive", b: "The customer’s payments", bf: "The customer’s bank in Brazil", bs: "US dollars, three payments", you: "To you", tax: "To the tax authority, income tax", cide: "To the tax authority, CIDE", all: "The customer pays in all", s: "You receive 1,000 dollars, and the customer pays 1,294 dollars.", note: "The customer pays both taxes to the Brazilian tax authority. CIDE does not appear on your invoice." },
};
function render(W: number, lang: Lang): string {
  const L = labels[lang], top = say([L.s, L.note], W);
  const p = pair(W, top.bottom + 12,
    { from: L.af, head: L.a, sub: L.as, rows: [{ l: L.item, r: usd(GROSS) }, { l: L.wh, r: usd(-WITHHELD) }, { l: L.got, r: usd(NET), strong: true, rule: true, tint: R.cash }] },
    { from: L.bf, head: L.b, sub: L.bs, rows: [{ l: L.you, r: usd(-NET), tint: R.cash }, { l: L.tax, r: usd(-WITHHELD) }, { l: L.cide, r: usd(-CIDE), tint: R.loss }, { l: L.all, r: usd(-(GROSS + CIDE)), strong: true, rule: true }] }, W < 480);
  return svg(W, p.bottom + 4, `${L.s} ${L.note}`, top.svg, p.svg);
}
export default defineFigure({ name: "brazil-invoice", title: { en: "An invoice to Brazil", zh: "一张开给巴西客户的发票" }, labels, params: {}, render: (st, lang) => render(st.w, lang), describe: (_st, lang) => `${labels[lang].s} ${labels[lang].note}` });
