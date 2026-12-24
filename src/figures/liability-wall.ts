// Practice 23: the kitchen fitter's supplier in the street, the business in front, the home
// behind. With a company a wall stands between them, and the four doors in it are the cases
// in which limited liability does not help.
import { defineFigure, type Lang, type State } from "bookkit/figures/types.ts";
import { el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { person } from "./lib/things.ts";
import { bubble, para } from "./lib/scene-2.ts";

type P = { form: string };
const labels = {
  zh: { home: "住房", savings: "他的存款", fitter: "师傅", till: "公司账户 5,000 欧", tillOwn: "生意的钱", bill: "欠我 30,000 欧", supplier: "供应商", doors: "签了个人担保|损害是他自己造成的|公司快没有钱时，没有尽到管理者的义务|公司的钱和他的钱混在一起", sCo: "设了 UG，供应商只能拿公司里的 5,000 欧，师傅的住房和存款在墙后面。", nCo: "墙上的四道门是有限责任不起作用的四种情况。债权人从那里可以要他个人还。", sOwn: "用个人名义，供应商的 30,000 欧可以从生意里拿，也可以从师傅的住房和存款里拿。", nOwn: "生意欠的钱就是他欠的钱，中间没有墙。" },
  en: { home: "Home", savings: "His savings", fitter: "Fitter", till: "Company account 5,000 euros", tillOwn: "Business money", bill: "You owe me 30,000 euros", supplier: "Supplier", doors: "He signed a personal guarantee|He caused the damage himself|Money was running out and he missed a manager’s duties|Company money and his own are mixed", sCo: "With a UG, the supplier can take only the 5,000 euros in the company. The fitter’s home and savings are behind the wall.", nCo: "The four doors are the cases in which limited liability does not help. Through them a creditor can demand that he pay personally.", sOwn: "Under his own name, the supplier can collect the 30,000 euros from the business and also from the fitter’s home and savings.", nOwn: "What the business owes is what he owes. There is no wall in between." },
};
const says = (p: P, lang: Lang) => { const L = labels[lang]; return p.form === "own" ? [L.sOwn, L.nOwn] : [L.sCo, L.nCo]; };
const rect = (x: number, y: number, w: number, h: number, a: Record<string, string | number> = {}) => el("rect", { x, y, width: w, height: h, fill: C.paper, stroke: C.ink2, "stroke-width": 1.2, ...a });
function house(x: number, y: number, w: number, h: number): string {
  const r = h * 0.42;
  return el("path", { d: `M${x + w * 0.76},${y - h + 2}v${r * 0.6}h${w * 0.09}v${-r * 0.4}Z`, fill: C.ink2 }) + rect(x + w * 0.08, y - h + r, w * 0.84, h - r) + el("path", { d: `M${x},${y - h + r}L${x + w / 2},${y - h}L${x + w},${y - h + r}Z`, fill: R.cash, stroke: R.cash, "stroke-linejoin": "round" }) +
    rect(x + w * 0.2, y - h * 0.42, w * 0.2, h * 0.2, { fill: R.cash, "fill-opacity": 0.2 }) + rect(x + w * 0.58, y - h * 0.42, w * 0.2, h * 0.42, { fill: C.panel });
}
// A money box with a slot and a lock.
const box = (x: number, y: number, w: number, h: number, color: string) => rect(x, y - h, w, h, { rx: 4, fill: C.paper }) + rect(x, y - h, w, h, { rx: 4, fill: color, "fill-opacity": 0.3, stroke: color }) + rect(x + w * 0.28, y - h + 6, w * 0.44, 3.5, { fill: C.ink2, stroke: "none" }) + el("circle", { cx: x + w / 2, cy: y - h * 0.35, r: 4, fill: C.ink2 });
function render(st: State<P>, lang: Lang): string {
  const W = st.w, L = labels[lang], co = st.p.form !== "own", ss = says(st.p, lang), top = say(ss, W), narrow = W < 480, y0 = top.bottom + 12, out: string[] = [];
  const wallTop = y0 + 116, wallH = !co ? 70 : narrow ? 152 : 108, wallBase = wallTop + wallH, street = wallBase + (narrow ? 162 : 154), H = street + 26 - y0, small = { "font-size": TYPE.small, "text-anchor": "middle", class: "fig-t" };
  out.push(el("rect", { x: 0, y: y0, width: W, height: H, rx: 8, fill: C.panel }));
  // Behind: the home and the savings.
  const back = wallTop - 24, hx = narrow ? 34 : W * 0.24, hw = narrow ? 92 : 108, sx = narrow ? 212 : W * 0.62;
  const homeC = hx + hw / 2, saveC = sx + 29;
  const doors = L.doors.split("|"), cell = (W - 12) / 4, dc = (i: number) => 6 + cell * (i + 0.5), dw = narrow ? 32 : 40, dh = 50;
  const trail = (d: string) => el("path", { d, fill: "none", stroke: R.loss, "stroke-width": 2, "stroke-dasharray": "2 6", "stroke-linecap": "round" });
  const sup = narrow ? 44 : 78, supH = narrow ? 76 : 88, tillX = narrow ? 206 : W * 0.6, fit = narrow ? 164 : W * 0.49, tc = tillX + 29;
  // The way from the supplier to the money.
  out.push(trail(`M${sup + 34},${street - 12}H${tillX - 6}`));
  if (!co) out.push(trail(`M${sup + 6},${street - supH - (narrow ? 62 : 48)}C${sup + 6},${wallTop + 40} ${homeC - 40},${wallTop + 60} ${homeC},${back + 30}`), trail(`M${sup + 6},${street - supH - (narrow ? 62 : 48)}C${sup + 60},${wallTop + 50} ${saveC - 60},${wallTop + 60} ${saveC},${back + 30}`));
  out.push(house(hx, back, hw, 84), box(sx, back, 58, 44, R.cash), person(fit, back, narrow ? 54 : 60, R.cash), text(fit, back + 16, L.fitter, small), text(homeC, back + 16, L.home, small), text(saveC, back + 16, L.savings, small));
  if (co) {
    // The brick wall and its four open doors, the case written over each.
    out.push(rect(0, wallTop, W, wallH, { fill: C.paper, stroke: "none" }), rect(0, wallTop, W, wallH, { fill: C.ink3, "fill-opacity": 0.2, stroke: "none" }), rect(0, wallTop - 5, W, 7, { fill: C.ink2, stroke: "none" }));
    for (let r = 0; r * 12 < wallH - 4; r++) { const y = wallTop + 8 + r * 12; out.push(el("line", { x1: 0, x2: W, y1: y, y2: y, stroke: C.ink3, "stroke-width": 0.5, "stroke-opacity": 0.6 })); for (let x = r % 2 ? 15 : 0; x < W; x += 30) if (y + 12 <= wallBase) out.push(el("line", { x1: x, x2: x, y1: y, y2: y + 12, stroke: C.ink3, "stroke-width": 0.5, "stroke-opacity": 0.6 })); }
    doors.forEach((d, i) => {
      const cx = dc(i), p = para(cx, wallTop + 20, d, cell - (narrow ? 12 : 22), { size: TYPE.small, anchor: "middle", lh: 13 });
      out.push(el("rect", { x: cx - cell / 2 + 3, y: wallTop + 7, width: cell - 6, height: p.lines * 13 + 7, rx: 3, fill: C.paper, stroke: C.rule }), p.svg);
      out.push(rect(cx - dw / 2, wallBase - dh, dw, dh, { fill: C.panel, "stroke-width": 1.6 }), el("path", { d: `M${cx - dw / 2},${wallBase - dh}l-9,6V${wallBase + 5}l9,-5Z`, fill: R.loss, "fill-opacity": 0.55, stroke: C.ink2 }), trail(`M${cx + 3},${wallBase + 16}V${wallBase - dh + 14}`));
    });
  }
  // The street: the supplier with the bill, the money and the vehicle of the business.
  out.push(el("path", { d: `M0,${street}H${W}v18a8,8 0 0 1 -8,8H8a8,8 0 0 1 -8,-8Z`, fill: C.ink3, "fill-opacity": 0.3 }));
  out.push(person(sup, street, supH, C.ink2), bubble(8, street - supH - 12, narrow ? 116 : 168, L.bill, sup + 6, street - supH - 2, R.loss, R.loss), box(tillX, street, 58, 44, R.other));
  const tl = para(tc, 0, co ? L.till : L.tillOwn, narrow ? 116 : 200, { size: TYPE.small, anchor: "middle", lh: 13 });
  out.push(para(tc, street - 52 - (tl.lines - 1) * 13, co ? L.till : L.tillOwn, narrow ? 116 : 200, { size: TYPE.small, anchor: "middle", lh: 13 }).svg, text(sup, street + 17, L.supplier, small));
  return svg(W, y0 + H + 4, ss.join(" "), top.svg, ...out);
}
export default defineFigure({
  name: "liability-wall", title: { en: "What a creditor can reach", zh: "债权人能拿到什么" }, labels,
  params: { form: { kind: "choice", label: { en: "He trades", zh: "用什么名义经营" }, options: [{ value: "own", label: { en: "under his own name", zh: "个人名义" } }, { value: "co", label: { en: "through a UG", zh: "UG" } }], default: "co", control: "buttons" } },
  render: (st, lang) => render(st as State<P>, lang), describe: (st, lang) => says((st as State<P>).p, lang).join(" "),
});
