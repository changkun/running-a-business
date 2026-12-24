// Practice 12: the cash book of March beside the bank statement. Line by line they agree,
// except for the interest that the bank has credited and the company has not recorded.
import { defineFigure, type Lang } from "bookkit/figures/types.ts";
import { svg } from "bookkit/figures/lib/svg.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { euro } from "./lib/money.ts";
import { pair, type Row } from "./lib/things.ts";

export const OPENING = 150_900, MOVES = [1200, 7100, -200, -3600, -4500, -2600, -5600, 2100, -15_000], INTEREST = 200;
const labels = {
  zh: { lines: "一年预付款|71 笔自动扣款|平台手续费|两台电脑|房租和软件|2 月云服务|内容和广告|21 张旧发票|3 月工资", books: "现金账", from: "公司自己记的", bank: "银行对账单", bankFrom: "银行寄来的", month: "3 月，欧", open: "月初余额", close: "月末余额", interest: "存款利息", missing: "没有记", s: "银行多出 200 欧：存款利息已经到账，公司没有记。", note: "两张单子逐行对照，前九笔都一样，差额就在剩下的那一行。" },
  en: { lines: "One year, prepaid|71 direct debits|Platform fee|Two computers|Rent, software|Cloud, February|Content and ads|21 old invoices|March wages", books: "Cash book", from: "Kept by the company", bank: "Bank statement", bankFrom: "Sent by the bank", month: "March, euros", open: "Opening", close: "Closing", interest: "Interest", missing: "Not recorded", s: "The bank shows 200 euros more: interest has arrived, and the company has not recorded it.", note: "Compare the two sheets line by line. The first nine items agree, and the difference is in the line that is left." },
};
const signed = (v: number) => (v > 0 ? `+${euro(v)}` : euro(v));
function render(W: number, lang: Lang): string {
  const L = labels[lang], top = say([L.s, L.note], W), names = L.lines.split("|"), end = OPENING + MOVES.reduce((a, b) => a + b, 0);
  const same: Row[] = [{ l: L.open, r: euro(OPENING), strong: true }, ...MOVES.map((v, i) => ({ l: names[i], r: signed(v), rule: i === 0 }))];
  const p = pair(W, top.bottom + 12,
    { from: L.from, head: L.books, sub: L.month, rows: [...same, { l: L.missing, slot: R.loss }, { l: L.close, r: euro(end), strong: true, rule: true }] },
    { from: L.bankFrom, head: L.bank, sub: L.month, rows: [...same, { l: L.interest, r: signed(INTEREST), tint: R.loss }, { l: L.close, r: euro(end + INTEREST), strong: true, rule: true }] });
  return svg(W, p.bottom + 4, `${L.s} ${L.note}`, top.svg, p.svg);
}
export default defineFigure({ name: "bank-gap", title: { en: "The cash book and the bank statement", zh: "现金账和银行对账单" }, labels, params: {}, render: (st, lang) => render(st.w, lang), describe: (_st, lang) => `${labels[lang].s} ${labels[lang].note}` });
