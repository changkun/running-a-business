// Transfer 8: the way in for a seller from abroad. Three counters stand before the first
// sale in China, Japan and South Korea, and the sheet at each one says what to bring.
import { defineFigure, type Lang } from "bookkit/figures/types.ts";
import { el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { person } from "./lib/things.ts";
import { counter, para, paraHeight } from "./lib/scene-3.ts";

const labels = {
  zh: {
    s: "三国都有三个柜台要过，第一个柜台要的东西各不相同。", note: "从左向右走。柜台下面的纸，写着到这里要准备好什么。", signs: "能不能经营|怎样联系客户|怎样收款", names: "中国|日本|韩国", sale: "第一笔\u200b生意",
    cn: "先查产品要不要增值电信业务许可|对方明确同意，才能发开发邮件|客户付款时扣下 6% 的增值税，可能再扣 10% 的所得税", jp: "算不算持续交易，算就要先登记|对方同意，或对方按规定公开了邮箱|逐家签合同，10% 的消费税由买方申报", kr: "有没有用到 AI，有就要告诉用户并标记|对方明确同意，才能发开发邮件|客户的增值税登记号，没有就由你收 10%",
  },
  en: {
    s: "Each country has three counters to pass, and the first asks for something different in each.", note: "Walk from left to right. The sheet below each counter says what to have ready there.", signs: "May you operate?|How to contact customers|How to get paid", names: "China|Japan|South Korea", sale: "First sale",
    cn: "Check if the product needs a value-added telecom license|Express consent before any cold email|The customer holds back 6% VAT, perhaps also 10% income tax", jp: "Is this doing business continuously? If so, register first|Consent, or an address the company has published as the rules require|With a signed contract, the buyer declares the 10% consumption tax", kr: "Does it use AI? If so, tell users and label the output|Express consent before any cold email|The customer’s VAT number; without one, you charge 10%",
  },
};
function render(W: number, lang: Lang): string {
  const l = labels[lang], top = say([l.s, l.note], W), wide = W >= 560, left = wide ? 54 : 0, right = wide ? 66 : 0, gap = wide ? 16 : 7, w = (W - left - right - 2 * gap) / 3, ch = wide ? 66 : 54, pad = wide ? 9 : 6, inner = w - 2 * pad, size = { size: wide ? TYPE.body : TYPE.small }, colors = [R.cash, R.other, R.third], signs = l.signs.split("|"), names = l.names.split("|"), out: string[] = [];
  const x = (i: number) => left + i * (w + gap), signO = { size: TYPE.small, cls: "fig-t-strong", mid: true, lh: 14 }, sh = Math.max(...signs.map((s) => paraHeight(s, w - 2, signO)));
  let y = top.bottom + 14;
  [l.cn, l.jp, l.kr].forEach((row, r) => {
    const papers = row.split("|"), ph = Math.max(...papers.map((s) => paraHeight(s, inner, size))) + 2 * pad, cy = y + 24 + sh + 4, floor = cy + ch;
    out.push(text(2, y + 13, names[r], { "font-size": TYPE.title, class: "fig-t-strong" }), el("line", { x1: 0, x2: W, y1: floor, y2: floor, stroke: C.ink3, "stroke-width": 1.4 }));
    papers.forEach((s, i) => {
      out.push(para(x(i) + w / 2, y + 24 + (sh - paraHeight(signs[i], w - 2, signO)), signs[i], w - 2, signO), counter(x(i), cy, w, ch, colors[r]),
        el("rect", { x: x(i) + 2, y: floor + 9, width: w - 4, height: ph, transform: "translate(2 3)", fill: C.ink, "fill-opacity": 0.08 }), el("rect", { x: x(i) + 2, y: floor + 9, width: w - 4, height: ph, fill: C.paper, stroke: i ? C.rule : colors[r], "stroke-width": i ? 1 : 2 }),
        para(x(i) + pad, floor + 9 + pad, s, inner, size));
    });
    if (wide) {
      // The seller with a suitcase, and the open door at the end.
      out.push(person(20, floor, 54, C.ink, 0.85), el("path", { d: `M32,${floor}v-16h18v16ZM37,${floor - 16}v-4h8v4`, fill: C.paper, stroke: C.ink, "stroke-width": 1.3 }));
      const dx = W - 50;
      out.push(el("rect", { x: dx, y: cy + 2, width: 42, height: ch - 2, fill: C.paper, stroke: C.ink2, "stroke-width": 1.5 }), el("path", { d: `M${dx},${cy + 2}l15,8v${ch - 4}l-15,-6Z`, fill: colors[r], "fill-opacity": 0.5, stroke: C.ink2 }), para(dx + 21, floor + 12, l.sale, 62, { size: TYPE.small, cls: "fig-t-strong", mid: true, lh: 14 }));
    }
    y = floor + 9 + ph + 22;
  });
  return svg(W, y - 10, `${l.s} ${l.note}`, top.svg, ...out);
}
export default defineFigure({ name: "three-counters", title: { en: "Three counters before the first sale", zh: "第一笔生意之前的三个柜台" }, labels, params: {}, render: (st, lang) => render(st.w, lang), describe: (_st, lang) => `${labels[lang].s} ${labels[lang].note}` });
