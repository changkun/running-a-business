// Case 12: a year's revenue against the stock at its end.
import { defineFigure, type Lang } from "bookkit/figures/types.ts";
import { svg } from "bookkit/figures/lib/svg.ts";
import { curve, dots, frame, frameAxes, legend, vline } from "bookkit/figures/lib/plot.ts";
import { C } from "bookkit/figures/lib/theme.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";

export const YEARS = [2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021], REVENUE = [37.0, 35.8, 34.7, 30.5, 27.0, 30.3, 28.5, 22.3, 15.2, 19.7], STOCK = [14.3, 15.4, 17.8, 18.9, 17.4, 15.3, 16.3, 17.3, 15.0, 15.3];
const labels = {
  zh: { x: "年份", y: "百万英镑", rev: "全年收入", stock: "年末库存", cut: "减值 4.3", s: "2012 到 2021 年，收入少了 47%，库存反而多了 7%。", note: "2020 年的库存和一整年的收入差不多。" },
  en: { x: "year", y: "£ million", rev: "revenue of the year", stock: "stock at year's end", cut: "written down by 4.3", s: "From 2012 to 2021 revenue fell by 47% while stock rose by 7%.", note: "In 2020 the stock was worth about a whole year's revenue." },
};
function render(W: number, lang: Lang): string {
  const L = labels[lang], top = say([L.s, L.note], W), key = legend(4, top.bottom + 14, W - 8, [{ kind: "line", color: R.cash, label: L.rev }, { kind: "line", color: R.other, label: L.stock }]);
  const f = frame({ w: W, top: top.bottom + key.height + 32, height: 230, yDomain: [0, 40], xDomain: [2012, 2021], xTitle: L.x, yTitle: L.y, xFormat: String });
  return svg(W, f.bottom + 44, `${L.s} ${L.note}`, top.svg, key.svg, frameAxes(f, { xTitle: L.x, yTitle: L.y, xFormat: String }), vline(f, 2016, C.ink3, L.cut),
    curve(f, YEARS, REVENUE, { stroke: R.cash, "stroke-width": 2.4 }), curve(f, YEARS, STOCK, { stroke: R.other, "stroke-width": 2.4 }),
    dots(f, YEARS.map((y, i) => [y, REVENUE[i]]), { fill: R.cash }), dots(f, YEARS.map((y, i) => [y, STOCK[i]]), { fill: R.other }));
}
export default defineFigure({ name: "pittards-stock", title: { en: "Pittards: revenue and stock", zh: "Pittards 的收入和库存" }, labels, params: {}, render: (st, lang) => render(st.w, lang), describe: (_st, lang) => `${labels[lang].s} ${labels[lang].note}` });
