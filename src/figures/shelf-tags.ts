// Transfer 2: the three kinds of product on the shelf, each with a tag that says what 100
// euros of sales leave. The two lines that a tag usually lacks, setups and orders, take
// almost everything from the custom parts.
import { defineFigure, type Lang, type State } from "bookkit/figures/types.ts";
import { el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { euro, fill, one } from "./lib/money.ts";
import { tag } from "./lib/scene-3.ts";
import { PRODUCTS, per100 } from "../sim/scene-3.ts";

type P = { view: string };
const labels = {
  zh: { names: "标准件|定制件|维修", work: "一年换线 {s} 次|订单 {o} 张", sold: "卖出", direct: "材料和人工", setups: "换线", orders: "报价和接单", none: "没有写", left: "剩下", money: "{v} 欧", full: "每卖 100 欧，定制件看起来留下 28 欧，算上换线和接单只剩 3.2 欧。", fullNote: "吊牌上有底色的两行是换线和接单的开支，定制件最多。", part: "只减材料和人工时，定制件每卖 100 欧留下 28 欧，和标准件的 32 欧差不多。", partNote: "吊牌上有两行没有写。换成全部算上，看这两行各是多少。" },
  en: { names: "Standard parts|Custom parts|Repairs", work: "{s} setups a year|{o} orders", sold: "Sold", direct: "Materials, labor", setups: "Setups", orders: "Order handling", none: "not shown", left: "Left", money: "€{v}", full: "Of 100 euros of sales, custom parts seem to leave 28 euros. After setups and order handling only 3.2 euros are left.", fullNote: "The two shaded lines on each tag are the cost of setups and order handling. Custom parts have the most of it.", part: "With only materials and labor taken off, custom parts leave 28 euros of every 100, close to the 32 euros of standard parts.", partNote: "Two lines on the tags are not shown. Switch to all costs to see how much they are." },
};
const hex = (x: number, y: number, r: number) => `M${Array.from({ length: 6 }, (_v, i) => `${(x + r * Math.cos((i * Math.PI) / 3)).toFixed(1)},${(y + r * Math.sin((i * Math.PI) / 3)).toFixed(1)}`).join("L")}Z`;
// What stands on the board: base line y, centre x.
const goods: Array<(x: number, y: number) => string> = [
  // A tray of equal nuts.
  (x, y) => [0, 1, 2].map((r) => Array.from({ length: 6 - r }, (_v, i) => { const cx = x - 45 + r * 9 + i * 18, cy = y - 12 - r * 15; return el("path", { d: hex(cx, cy, 9), fill: R.cash, "fill-opacity": 0.3, stroke: R.cash, "stroke-width": 1.2 }) + el("circle", { cx, cy, r: 3.6, fill: C.paper, stroke: R.cash }); }).join("")).join("") + el("path", { d: `M${x - 62},${y - 14}v14h124v-14`, fill: "none", stroke: C.ink2, "stroke-width": 2 }),
  // Three different parts and the customer's drawing.
  (x, y) => el("rect", { x: x - 64, y: y - 58, width: 42, height: 54, fill: C.paper, stroke: C.ink3, transform: `rotate(-5 ${x - 43} ${y})` }) + el("path", { d: `M${x - 58},${y - 24}h12v-14h14M${x - 58},${y - 14}h22`, fill: "none", stroke: C.ink2, "stroke-dasharray": "3 2" }) +
    el("circle", { cx: x + 2, cy: y - 21, r: 20, fill: R.other, "fill-opacity": 0.3, stroke: R.other, "stroke-width": 1.4 }) + el("circle", { cx: x + 2, cy: y - 21, r: 7, fill: C.paper, stroke: R.other }) + [0, 1, 2, 3].map((i) => el("circle", { cx: x + 2 + 13.5 * Math.cos((i * Math.PI) / 2 + 0.78), cy: y - 21 + 13.5 * Math.sin((i * Math.PI) / 2 + 0.78), r: 2.2, fill: C.paper, stroke: R.other })).join("") +
    el("path", { d: `M${x + 29},${y}v-44h10v32h26v12Z`, fill: R.other, "fill-opacity": 0.3, stroke: R.other, "stroke-width": 1.4 }) + el("path", { d: `M${x + 46},${y - 17}v-8h-3v-9h20v9h-3v8Z`, fill: R.other, "fill-opacity": 0.5, stroke: R.other, "stroke-width": 1.2 }),
  // A tool box and a wrench.
  (x, y) => el("path", { d: `M${x - 48},${y}v-34h72v34ZM${x - 26},${y - 34}v-10h28v10`, fill: R.third, "fill-opacity": 0.25, stroke: R.third, "stroke-width": 1.5 }) + el("path", { d: `M${x - 48},${y - 20}h72M${x - 18},${y - 24}h12v8h-12Z`, fill: C.paper, stroke: R.third, "stroke-width": 1.3 }) +
    el("path", { d: "M-4,-52a11,11 0 0 1 3,-12v9h6v-9a11,11 0 0 1 3,12l-2,4v46a4,4 0 0 1 -8,0v-46Z", transform: `translate(${x + 44} ${y - 1}) rotate(9)`, fill: C.ink3, stroke: C.ink2 }),
];
function render(st: State<P>, lang: Lang): string {
  const W = st.w, l = labels[lang], all = st.p.view !== "part", says = all ? [l.full, l.fullNote] : [l.part, l.partNote], top = say(says, W), stack = W < 560, names = l.names.split("|");
  const TH = 134, col = stack ? W : W / 3, y0 = top.bottom + 14;
  const ticket = (x: number, y: number, w: number, i: number) => {
    const v = per100(PRODUCTS[i]), left = all ? v.after : v.before, at = (k: number) => y + 32 + k * 20, low = all && i === 1;
    const line = (k: number, s: string, r: string, a: Record<string, string> = {}) => text(x + 10, at(k), s, { "font-size": TYPE.body, class: "fig-t", ...a }) + text(x + w - 10, at(k), r, { "font-size": TYPE.body, "text-anchor": "end", class: "fig-t", ...a });
    const band = (k: number) => el("rect", { x: x + 5, y: at(k) - 14, width: w - 10, height: 19, rx: 3, fill: all ? R.loss : "none", "fill-opacity": i === 1 ? 0.26 : 0.1, stroke: all ? "none" : R.loss, "stroke-dasharray": "4 3" });
    return tag(x, y, w, TH, stack ? 0 : 16) + line(0, l.sold, fill(l.money, { v: 100 })) + line(1, l.direct, `−${one(v.direct)}`) + band(2) + line(2, l.setups, all ? `−${v.setups.toFixed(1)}` : l.none, all ? {} : { class: "fig-t-muted" }) + band(3) + line(3, l.orders, all ? `−${v.orders.toFixed(1)}` : l.none, all ? {} : { class: "fig-t-muted" }) +
      el("line", { x1: x + 10, x2: x + w - 10, y1: at(4) - 14, y2: at(4) - 14, stroke: C.ink2 }) + text(x + 10, at(4) + 4, l.left, { "font-size": TYPE.label, class: "fig-t-strong" }) + text(x + w - 10, at(4) + 6, fill(l.money, { v: left.toFixed(all ? 1 : 0) }), { "font-size": 17, "text-anchor": "end", class: "fig-t-strong", ...(low ? { fill: R.loss } : {}) });
  };
  const board = (x: number, y: number, w: number) => el("rect", { x, y, width: w, height: 8, rx: 1, fill: C.ink3 }) + el("rect", { x, y: y + 8, width: w, height: 3, fill: C.ink, "fill-opacity": 0.12 });
  const out: string[] = [];
  let bottom = 0;
  PRODUCTS.forEach((p, i) => {
    const work = fill(l.work, { s: euro(p.setups), o: euro(p.orders) }).split("|");
    if (stack) {
      const y = y0 + i * (TH + 26), gw = 150, by = y + 92;
      out.push(text(4, y + 12, names[i], { "font-size": TYPE.label, class: "fig-t-strong" }), goods[i](gw / 2, by), board(0, by, gw), ...work.map((s, k) => text(4, by + 27 + k * 15, s, { "font-size": TYPE.small, class: "fig-t-muted" })), ticket(gw + 8, y, W - gw - 12, i));
      bottom = y + TH + 8;
    } else {
      const x = i * col, cx = x + col / 2, by = y0 + 86;
      out.push(text(cx, y0 + 12, names[i], { "font-size": TYPE.label, "text-anchor": "middle", class: "fig-t-strong" }), goods[i](cx, by), ticket(x + 14, by + 27, col - 28, i), text(cx, by + 27 + TH + 20, work.join(lang === "zh" ? "，" : ", "), { "font-size": TYPE.small, "text-anchor": "middle", class: "fig-t-muted" }));
      bottom = by + 27 + TH + 28;
    }
  });
  if (!stack) out.unshift(board(0, y0 + 86, W), ...[0, W - 6].map((x) => el("rect", { x, y: y0 + 24, width: 6, height: 96, fill: C.ink3 })));
  return svg(W, bottom, says.join(" "), top.svg, ...out);
}
export default defineFigure({
  name: "shelf-tags", title: { en: "Three products on a shelf and what they leave", zh: "货架上的三类产品各留下多少" }, labels,
  params: { view: { kind: "choice", label: { en: "Costs on the tag", zh: "吊牌上写什么" }, options: [{ value: "part", label: { en: "materials and labor only", zh: "只写材料和人工" } }, { value: "all", label: { en: "setups and orders too", zh: "加上换线和接单" } }], default: "all", control: "buttons" } },
  render: (st, lang) => render(st as State<P>, lang), describe: (st, lang) => { const l = labels[lang]; return (st as State<P>).p.view === "part" ? `${l.part} ${l.partNote}` : `${l.full} ${l.fullNote}`; },
});
