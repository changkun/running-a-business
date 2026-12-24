// Transfer 7: one offer on a desk in Germany and on one in Sweden, line beside line. The
// lines that change are marked as with a highlighter, and the limit of liability, copied
// from an English template, is struck out on the German page.
import { defineFigure, type Lang } from "bookkit/figures/types.ts";
import { el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { table } from "./lib/things.ts";
import { para, paraHeight, type Para } from "./lib/scene-3.ts";

const labels = {
  zh: {
    s: "同一份报价放到德国和瑞典，六条里有三条不能照抄。", note: "画了底色的是要改或要查的，没有底色的两国相同。最危险的是最后一条，照抄模板可能等于没有上限。", de: "给德国客户的报价", se: "给瑞典客户的报价", pen: "整条可能无效。客户损失 50,000 欧，就可能要求赔 50,000 欧。", fix: "改法：写明故意、重大过失、人身伤害除外。", ask: "本书没有核对瑞典的规则，请当地律师看。",
    k: "语言|增值税|付款期限|每月价格|迟付利息|责任上限", dv: "法律没有要求，问客户|客户自己申报|没有约定时 30 天|100 欧|基准利率加 9 个百分点，另加 40 欧|赔偿以最近 12 个月的费用为上限，共 1,200 欧", sv: "法律没有要求，问客户|客户自己申报|没有约定时 30 天|约 114.5 欧，按价格水平换算，作为起点|参考利率加 8 个百分点，另加 450 瑞典克朗|赔偿以最近 12 个月的费用为上限",
  },
  en: {
    s: "Of the six lines of one offer, three cannot be copied between Germany and Sweden.", note: "The shaded lines have to be changed or checked, and the others are the same in both countries. The last is the most dangerous: a copied template may leave you with no limit at all.", de: "Offer to a German customer", se: "Offer to a Swedish customer", pen: "May be void as a whole. A customer who loses 50,000 euros may claim 50,000 euros.", fix: "Change: state that intent, gross negligence and personal injury are not limited.", ask: "This book has not checked the Swedish rules. Ask a local lawyer.",
    k: "Language|VAT|Payment term|Price a month|Interest on late payment|Limit of liability", dv: "Not set by law, ask the customer|Declared by the customer|30 days if nothing is agreed|100 euros|Base rate plus 9 points, plus 40 euros|Liability is limited to the fees of the last 12 months, 1,200 euros", sv: "Not set by law, ask the customer|Declared by the customer|30 days if nothing is agreed|About 114.5 euros, from the price level|Reference rate plus 8 points, plus 450 Swedish kronor|Liability is limited to the fees of the last 12 months",
  },
};
function render(W: number, lang: Lang): string {
  const l = labels[lang], top = say([l.s, l.note], W), narrow = W < 480, m = narrow ? 6 : 18, gap = narrow ? 6 : 26, w = (W - 2 * m - gap) / 2, pad = narrow ? 8 : 14, inner = w - 2 * pad, y0 = top.bottom + 12, small = { size: TYPE.small, cls: "fig-t-muted" }, body: Para = { size: narrow ? TYPE.small : TYPE.body, lh: narrow ? 15 : 17 };
  const [dv, sv, ks] = [l.dv, l.sv, l.k].map((s) => s.split("|")), head = { size: TYPE.label, cls: "fig-t-strong", lh: 17 };
  const py = y0 + m, headH = Math.max(paraHeight(l.de, inner, head), paraHeight(l.se, inner, head)) + 22;
  const hand = (s: string, color: string): Para => ({ ...body, cls: "fig-t-strong", fill: color });
  let y = py + headH;
  const out: string[] = [];
  ks.forEach((k, i) => {
    const last = i === 5, marked = i >= 3, h = 17 + Math.max(paraHeight(dv[i], inner, body), paraHeight(sv[i], inner, body)) + (last ? 0 : 9), kh = narrow && lang === "en" ? paraHeight(k, inner, small) - 15 : 0;
    [dv[i], sv[i]].forEach((v, c) => {
      const x = m + c * (w + gap);
      if (marked) out.push(el("rect", { x: x + 4, y: y - 3, width: w - 8, height: h + kh - (last ? -6 : 3), rx: 3, fill: last ? R.loss : R.other, "fill-opacity": 0.16 }));
      out.push(para(x + pad, y, k, inner, small), para(x + pad, y + 16 + kh, v, inner, { ...body, ...(last && !c ? { strike: R.loss } : {}) }));
    });
    y += h + kh;
  });
  // What the pen adds under the clause.
  y += 12;
  const pen = [paraHeight(l.pen, inner, hand("", R.loss)), paraHeight(l.fix, inner, hand("", R.gain)), paraHeight(l.ask, inner, hand("", R.loss))], end = y + Math.max(pen[0] + 7 + pen[1], pen[2]) + 10;
  const page = (x: number, title: string) => el("path", { d: `M${x},${py}h${w - 16}l16,16V${end}H${x}Z`, transform: "translate(2 3)", fill: C.ink, "fill-opacity": 0.09 }) + el("path", { d: `M${x},${py}h${w - 16}l16,16V${end}H${x}Z`, fill: C.paper, stroke: C.rule }) + el("path", { d: `M${x + w - 16},${py}v16h16`, fill: C.panel, stroke: C.rule }) + para(x + pad, py + 10, title, inner - 10, head) + el("line", { x1: x + pad, x2: x + w - pad, y1: py + headH - 8, y2: py + headH - 8, stroke: C.ink2 });
  const x2 = m + w + gap;
  return svg(W, end + m + 4, `${l.s} ${l.note}`, top.svg, table(y0, W, end + m + 2 - y0), page(m, l.de), page(x2, l.se), ...out,
    para(m + pad, y, l.pen, inner, hand("", R.loss)), para(m + pad, y + pen[0] + 7, l.fix, inner, hand("", R.gain)), para(x2 + pad, y, l.ask, inner, hand("", R.loss)));
}
export default defineFigure({ name: "offer-two-desks", title: { en: "One offer in Germany and in Sweden", zh: "同一份报价在德国和瑞典" }, labels, params: {}, render: (st, lang) => render(st.w, lang), describe: (_st, lang) => `${labels[lang].s} ${labels[lang].note}` });
