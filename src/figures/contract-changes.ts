// Practice 5: one page of the contract after the talks. What the other side asked for is struck
// out, what was agreed is written in, and the margin says why it could be agreed.
import { defineFigure, type Lang } from "bookkit/figures/types.ts";
import { el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { table } from "./lib/things.ts";
import { block, key, paper } from "./lib/scene-1.ts";

interface Clause { t: string; old?: string; add: Array<{ s: string; give?: boolean; why?: string }> }
const labels = {
  zh: { s: "对方提出的五个条件都划掉了，写上了谈成的条件。", note: "橙色是公司让出的，绿色是公司换回的。公司让出一成价格和两项数据条款，换回付款、期限、接口费和一般责任的上限。", give: "公司让出", get: "公司换回", head: "软件订阅合同，10 个分所" },
  en: { s: "All five terms the other side asked for are struck out, and the agreed terms are written in.", note: "Orange is what the company gave: 10% off the price and two terms on data. Green is what it received: payment on signing, a fixed term, a fee for the connection and a limit on ordinary liability.", give: "Given by the company", get: "Received in return", head: "Software subscription contract, 10 offices" },
};
const clauses: Record<Lang, Clause[]> = {
  zh: [
    { t: "1 价格", old: "每个分所每月 75 欧", add: [{ s: "每个分所每月 90 欧", give: true, why: "标价 100 欧。采购部门要有折扣才能批准" }] },
    { t: "2 付款", old: "按月开票，60 天内付款", add: [{ s: "签约时付清一年，10,800 欧", why: "年度预算里的预付款可以走另一个流程" }] },
    { t: "3 期限", old: "随时可以停止", add: [{ s: "12 个月。提前 60 天通知，否则续一年" }] },
    { t: "4 接口", old: "免费开发", add: [{ s: "对方付 3,000 欧，软件的权利留在公司" }] },
    { t: "5 责任", old: "没有上限", add: [{ s: "以 12 个月费用为上限，故意、重大过失、人身伤害等依法不能限制的除外", why: "对方不在意其他损失" }, { s: "数据泄露另设上限 100,000 欧，由保险覆盖", give: true, why: "对方最担心单据泄露" }] },
    { t: "6 数据", add: [{ s: "合同结束后 30 天内可以导出全部数据", give: true }] },
  ],
  en: [
    { t: "1 Price", old: "75 euros a month per office", add: [{ s: "90 euros a month per office", give: true, why: "List price: 100 euros. Purchasing needs a discount to approve" }] },
    { t: "2 Payment", old: "Monthly invoices, payment within 60 days", add: [{ s: "One year in full on signing, 10,800 euros", why: "Payments in the annual budget can go through another procedure" }] },
    { t: "3 Term", old: "The customer may stop at any time", add: [{ s: "12 months. 60 days’ notice, otherwise it renews for a year" }] },
    { t: "4 Connection", old: "Developed free of charge", add: [{ s: "The customer pays 3,000 euros; the rights to the software stay with the company" }] },
    { t: "5 Liability", old: "No limit", add: [{ s: "Limited to 12 months of fees, except intent, gross negligence, personal injury and other cases the law does not allow to be limited", why: "Other losses do not matter much to them" }, { s: "Separate limit of 100,000 euros for data leaks, covered by insurance", give: true, why: "Their greatest worry is a leak of documents" }] },
    { t: "6 Data", add: [{ s: "All data can be exported for 30 days after the contract ends", give: true }] },
  ],
};
function render(W: number, lang: Lang): string {
  const L = labels[lang], top = say([L.s, L.note], W), narrow = W < 480, m = narrow ? 8 : 20, x = m, w = W - 2 * m, pad = narrow ? 14 : 26, side = narrow ? 0 : 178, inner = w - 2 * pad - side - (side ? 18 : 0);
  const legend = key(4, top.bottom + 14, W - 8, [{ c: R.other, t: L.give }, { c: R.gain, t: L.get }]), y0 = legend.bottom + 6, py = y0 + m, nx = x + w - pad - side;
  let y = py + pad + 8;
  const out = [text(x + pad, y, L.head, { "font-size": TYPE.title, class: "fig-t-strong" }), el("line", { x1: x + pad, x2: x + w - pad, y1: y + 10, y2: y + 10, stroke: C.ink2 })];
  y += 34;
  for (const c of clauses[lang]) {
    out.push(text(x + pad, y, c.t, { "font-size": TYPE.body, class: "fig-t-strong" }));
    y += 18;
    if (c.old) { const o = block(x + pad + 14, y, c.old, inner - 14, { fill: C.ink3, strike: true, lh: 17 }); out.push(o.svg); y = o.bottom + 2; }
    for (const a of c.add) {
      const col = a.give ? R.other : R.gain, b = block(x + pad + 14, y, a.s, inner - 14, { size: TYPE.label, fill: col, lh: 18 });
      // The mark an editor sets where words go in.
      out.push(el("path", { d: `M${x + pad},${y + 3}l4,-9l4,9`, fill: "none", stroke: col, "stroke-width": 1.6 }), b.svg);
      if (a.why && narrow) { const n = block(x + pad + 14, b.bottom - 1, a.why, inner - 14, { size: TYPE.small, cls: "fig-t-muted" }); out.push(n.svg); y = n.bottom + 5; } else if (a.why) {
        const n = block(nx, y, a.why, side, { size: TYPE.small, cls: "fig-t-muted", lh: 15 });
        out.push(n.svg); y = Math.max(b.bottom, n.bottom + 3) + 2;
      } else y = b.bottom + 2;
    }
    y += 9;
  }
  const h = y - py + pad - 24, edge = side ? el("line", { x1: nx - 10, x2: nx - 10, y1: py + pad + 28, y2: py + h - pad + 6, stroke: C.grid }) : "";
  const page = paper(x, py, w, h, 2);
  return svg(W, py + h + m + 4, `${L.s} ${L.note}`, top.svg, legend.svg, table(y0, W, h + 2 * m), page, edge, ...out);
}
export default defineFigure({ name: "contract-changes", title: { en: "The contract page after the talks", zh: "谈判以后的合同页" }, labels, params: {}, render: (st, lang) => render(st.w, lang), describe: (_st, lang) => `${labels[lang].s} ${labels[lang].note}` });
