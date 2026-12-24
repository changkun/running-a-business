// Practice 16: the new marketing manager at the desk, with a price tag on everything the
// position costs in the first year. In a later year the tags of the one-time items are gone.
import { defineFigure, type Lang, type State } from "bookkit/figures/types.ts";
import { el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { euro, fill } from "./lib/money.ts";
import { person } from "./lib/things.ts";
import { TAG_H, tag, tagWidth } from "./lib/scene-2.ts";
import { POST, firstYear, yearly } from "../sim/scene-2.ts";

type P = { year: string };
const labels = {
  zh: { salary: "税前工资", charges: "法定负担", software: "软件账号", desk: "办公位", computer: "电脑和设备", ad: "招聘广告", owner: "owner 的 90 小时", post: "招聘", first: "第一年这个岗位要花 {t} 欧，其中工资是 {s} 欧，其余的牌子加起来是 {r} 欧。", later: "以后每年要花 {t} 欧，其中工资是 {s} 欧，其余的牌子加起来是 {r} 欧。", nFirst: "每块牌子是一年的花费，欧。橙色的三块只在第一年出现，切换到以后每年再看一次。", nLater: "电脑、招聘广告和 owner 带新人的时间只在第一年花，所以牌子不见了。" },
  en: { salary: "Salary before tax", charges: "Charges by law", software: "Software", desk: "Desk", computer: "Computer", ad: "Job ad", owner: "Owner’s 90 hours", post: "Job", first: "The position costs {t} euros in the first year. The salary is {s} euros, and the other tags add up to {r} euros.", later: "The position costs {t} euros in each later year. The salary is {s} euros, and the other tags add up to {r} euros.", nFirst: "Each tag shows the cost for one year in euros. The three orange tags appear only in the first year. Switch to a later year to compare.", nLater: "The computer, the job ad and the owner’s time are paid only in the first year, so their tags are gone." },
};
const says = (p: P, lang: Lang) => {
  const L = labels[lang], first = p.year !== "later", t = first ? firstYear() : yearly();
  return [fill(first ? L.first : L.later, { t: euro(t), s: euro(POST.salary), r: euro(t - POST.salary) }), first ? L.nFirst : L.nLater];
};
function render(st: State<P>, lang: Lang): string {
  const W = st.w, L = labels[lang], first = st.p.year !== "later", ss = says(st.p, lang), top = say(ss, W), narrow = W < 480, y0 = top.bottom + 12, once = R.other, each = R.cash;
  // Where things stand, wide and narrow; y counts from the top of the room.
  const k = narrow
    ? { h: 350, floor: 330, desk: 250, x1: 90, x2: W - 8, person: 150, owner: 40, ownerH: 104, ad: 14, adY: 14, screen: 196, sw: 74, sh: 54, letter: W - 46, pc: W - 52 }
    : { h: 296, floor: 272, desk: 192, x1: W * 0.24, x2: W * 0.74, person: W * 0.37, owner: W - 90, ownerH: 120, ad: 34, adY: 22, screen: W * 0.5, sw: 104, sh: 66, letter: W * 0.24 + 14, pc: W * 0.74 - 58 };
  const Y = (v: number) => y0 + v, out: string[] = [], desk = Y(k.desk), floor = Y(k.floor);
  const rect = (x: number, y: number, w: number, h: number, a: Record<string, string | number> = {}) => el("rect", { x, y, width: w, height: h, fill: C.paper, stroke: C.ink2, "stroke-width": 1.1, ...a });
  const line = (x1: number, x2: number, y: number) => el("line", { x1, x2, y1: y, y2: y, stroke: C.ink3 });
  // The room: a wall and a floor.
  out.push(el("rect", { x: 0, y: y0, width: W, height: k.h, rx: 8, fill: C.panel }), el("path", { d: `M0,${floor}H${W}V${Y(k.h) - 8}a8,8 0 0 1 -8,8H8a8,8 0 0 1 -8,-8Z`, fill: C.ink3, "fill-opacity": 0.3 }));
  // The job advertisement pinned to the wall.
  const aw = 58, ay = Y(k.adY);
  out.push(rect(k.ad, ay, aw, 68), text(k.ad + aw / 2, ay + 23, L.post, { "font-size": TYPE.body, "text-anchor": "middle", class: "fig-t-strong" }), line(k.ad + 9, k.ad + aw - 9, ay + 34), line(k.ad + 9, k.ad + aw - 9, ay + 43), line(k.ad + 9, k.ad + aw - 22, ay + 52), el("circle", { cx: k.ad + aw / 2, cy: ay + 5, r: 3, fill: R.loss }));
  // The new employee on a chair behind the desk.
  out.push(el("rect", { x: k.person - 28, y: desk - 54, width: 56, height: 60, rx: 9, fill: C.ink3, "fill-opacity": 0.45 }), person(k.person, desk, 84, each));
  // The desk with the screen, the letter and the computer under it.
  const leg = (x: number) => rect(x, desk + 9, 7, floor - desk - 9, { fill: C.ink2, "fill-opacity": 0.6, stroke: "none" });
  out.push(rect(k.x1, desk, k.x2 - k.x1, 9, { fill: C.ink2, "fill-opacity": 0.8, stroke: "none" }), leg(k.x1 + 8), leg(k.x2 - 15));
  const sy = desk - k.sh - 12, mid = k.screen + k.sw / 2, pane = (k.sw - 16) / 3;
  out.push(rect(mid - 6, sy + k.sh, 12, 10, { fill: C.ink3 }), rect(mid - 20, desk - 3, 40, 3, { fill: C.ink3, stroke: "none" }), rect(k.screen, sy, k.sw, k.sh, { rx: 4, "stroke-width": 2.4 }), rect(k.screen + 6, sy + 6, k.sw - 12, 9, { fill: each, "fill-opacity": 0.35, stroke: "none" }), ...[0, 1, 2].map((i) => rect(k.screen + 10 + i * pane, sy + 21, pane - 4, k.sh - 29, { fill: C.panel, stroke: C.ink3, "stroke-width": 0.8 })));
  const cy = floor - 46;
  out.push(rect(k.pc, cy, 26, 46, { rx: 2 }), el("circle", { cx: k.pc + 13, cy: cy + 10, r: 2.5, fill: R.gain }), ...[22, 28, 34].map((v) => line(k.pc + 6, k.pc + 20, cy + v)));
  out.push(rect(k.letter, desk - 23, 34, 23), el("path", { d: `M${k.letter},${desk - 23}l17,13l17,-13`, fill: "none", stroke: C.ink2 }));
  // The owner, who interviews and trains.
  if (first) out.push(person(k.owner, floor, k.ownerH, C.ink2, 0.8));
  // The tags; `up` stands above a thing on a string.
  const wOf = (n: string, v: number) => tagWidth(n, euro(v)), up = (x: number, y: number, yThing: number, n: string, v: number, c: string, cx = x) => tag(cx, Y(y), n, euro(v), c, [[x, Y(y) + TAG_H], [x, yThing]]);
  const keep = (cx: number, n: string, v: number) => Math.min(W - 6 - wOf(n, v) / 2, Math.max(6 + wOf(n, v) / 2, cx));
  out.push(up(k.person, narrow ? 86 : 40, desk - 84, L.salary, POST.salary, each), up(mid, narrow ? 130 : 48, sy, L.software, POST.software, each));
  const lx = k.letter + 17;
  out.push(narrow ? up(lx, 74, desk - 20, L.charges, POST.charges, each, keep(lx, L.charges, POST.charges)) : up(lx, 96, desk - 20, L.charges, POST.charges, each, lx - wOf(L.charges, POST.charges) / 2 + 12));
  const dt = narrow ? 158 : k.person + 6;
  out.push(tag(dt, desk + 21, L.desk, euro(POST.desk), each, [[dt, desk + 9], [dt, desk + 21]]));
  if (first) {
    const aW = wOf(L.ad, POST.ad), pw = wOf(L.computer, POST.computer), oy = narrow ? 172 : 96;
    out.push(narrow ? tag(k.ad + aw + 12 + aW / 2, ay + 12, L.ad, euro(POST.ad), once, [[k.ad + aw, ay + 30], [k.ad + aw + 12, ay + 30]]) : tag(k.ad + aw / 2, ay + 80, L.ad, euro(POST.ad), once, [[k.ad + aw / 2, ay + 68], [k.ad + aw / 2, ay + 80]]));
    out.push(tag(k.pc - 12 - pw / 2, cy + 3, L.computer, euro(POST.computer), once, [[k.pc - 12, cy + 24], [k.pc, cy + 24]]), up(k.owner, oy, floor - k.ownerH, L.owner, POST.owner, once, keep(k.owner, L.owner, POST.owner)));
  }
  return svg(W, Y(k.h) + 4, ss.join(" "), top.svg, ...out);
}
export default defineFigure({
  name: "new-desk", title: { en: "What a new employee’s desk costs", zh: "一个新岗位的花费" }, labels,
  params: { year: { kind: "choice", label: { en: "Show", zh: "看哪一年" }, options: [{ value: "first", label: { en: "first year", zh: "第一年" } }, { value: "later", label: { en: "each later year", zh: "以后每年" } }], default: "first", control: "buttons" } },
  render: (st, lang) => render(st as State<P>, lang), describe: (st, lang) => says((st as State<P>).p, lang).join(" "),
});
