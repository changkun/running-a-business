// Practice 9: a wall calendar with the day a contract renews and the last day to give notice,
// for a notice period of 30, 60 or 90 days.
import { defineFigure, type Lang, type State } from "bookkit/figures/types.ts";
import { el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { fill } from "./lib/money.ts";
import { table } from "./lib/things.ts";
import { block, paper } from "./lib/scene-1.ts";
import { END, day, lastDay, month, reminder } from "../sim/scene-1.ts";

type P = { notice: number };
const labels = {
  zh: { s: "合同到 12 月 31 日，最晚 {d} 就要发出取消通知。", note: "涂了颜色的 {n} 天里再通知已经太晚，合同会自动续 12 个月，再付 4,800 欧。", week: "一二三四五六日", wd: "日一二三四五六", months: "9 月|10 月|11 月|12 月", rem: "{d}：提醒自己，开始比较和谈判", last: "{d}，星期{w}：最晚发出通知", end: "{d}：自动续 12 个月", date: "{m} 月 {d} 日" },
  en: { s: "The contract runs until December 31, but the last day to give notice is {d}.", note: "Notice given in the {n} shaded days is too late. The contract then renews for 12 months and costs another 4,800 euros.", week: "SMTWTFS", wd: "Sunday|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday", months: "September|October|November|December", rem: "{d}: reminder, start comparing and negotiating", last: "{d}, a {w}: last day to give notice", end: "{d}: renews for 12 months", date: "{m} {d}" },
};
const dated = (t: number, lang: Lang) => { const q = day(t); return fill(labels[lang].date, { m: lang === "zh" ? q.m : labels.en.months.split("|")[q.m - 9], d: q.d }); };
const says = (n: number, lang: Lang) => [fill(labels[lang].s, { d: dated(lastDay(n), lang) }), fill(labels[lang].note, { n })];
function render(st: State<P>, lang: Lang): string {
  const W = st.w, n = Number(st.p.notice), L = labels[lang], two = says(n, lang), top = say(two, W), narrow = W < 480, cols = narrow ? 2 : 4, m = narrow ? 6 : 14, pad = narrow ? 8 : 14, gap = narrow ? 12 : 18, w = W - 2 * m, mw = (w - 2 * pad - gap * (cols - 1)) / cols, cell = mw / 7, ch = narrow ? 20 : 22;
  const y0 = top.bottom + 12, py = y0 + 28, first = lang === "zh" ? 1 : 0, last = lastDay(n), rem = reminder(n), week = [...L.week], months = L.months.split("|"), weekday = lang === "zh" ? [...L.wd] : L.wd.split("|");
  const notes = [{ t: rem, s: L.rem, c: R.other }, { t: last, s: L.last, c: R.loss }, { t: END, s: L.end, c: C.ink }].map((q) => ({ ...q, s: fill(q.s, { d: dated(q.t, lang), w: weekday[day(q.t).wd] }), m: day(q.t).m }));
  const skips = [9, 10, 11, 12].map((mo) => (month(2027, mo).first - first + 7) % 7), weeks = Math.max(...skips.map((k, i) => Math.ceil((k + month(2027, i + 9).days) / 7))), grid = 36 + weeks * ch;
  // What is written under each month, and the height a row of months needs for it.
  const said = months.map((_n, i) => { let h = 0; const v = notes.filter((q) => q.m === i + 9).map((q) => { const at = h, b = block(0, 0, q.s, mw, { size: narrow ? TYPE.small : TYPE.body, cls: "fig-t-strong", lh: 15 }); h += b.bottom + 11; return { q, at }; }); return { v, h }; });
  const rowH = Array.from({ length: months.length / cols }, (_v, r) => grid + 22 + Math.max(...said.slice(r * cols, (r + 1) * cols).map((q) => q.h)));
  const at = (i: number) => ({ x: m + pad + (i % cols) * (mw + gap), y: py + 46 + (i >= cols ? rowH[0] : 0) });
  const sheets = months.map((name, i) => {
    const mo = i + 9, o = at(i), f = month(2027, mo), skip = skips[i];
    const days = Array.from({ length: f.days }, (_v, k) => {
      const t = Date.UTC(2027, mo - 1, k + 1), c = (skip + k) % 7, r = Math.floor((skip + k) / 7), x = o.x + c * cell, y = o.y + 36 + r * ch, late = t > last && t <= END, hit = notes.find((q) => q.t === t), cx = x + cell / 2, cy = y + ch / 2;
      return (late ? el("rect", { x, y: y + 1, width: cell + 0.3, height: ch - 2, fill: R.loss, "fill-opacity": 0.17 }) : "") + (hit ? el("circle", { cx, cy, r: ch / 2 - 0.5, fill: hit.c }) : "") + text(cx, cy + 4, k + 1, { "text-anchor": "middle", "font-size": TYPE.small, class: hit ? "fig-t-strong" : "fig-t", ...(hit ? { style: `fill:${C.paper}` } : {}) });
    });
    const under = said[i].v.map(({ q, at: dy }) => { const ny = o.y + grid + 22 + dy; return el("line", { x1: o.x, x2: o.x + mw, y1: ny - 15, y2: ny - 15, stroke: q.c, "stroke-width": 2 }) + block(o.x, ny, q.s, mw, { size: narrow ? TYPE.small : TYPE.body, cls: "fig-t-strong", lh: 15 }).svg; });
    return text(o.x, o.y + 10, name, { "font-size": TYPE.label, class: "fig-t-strong" }) + week.map((_d, k) => text(o.x + (k + 0.5) * cell, o.y + 29, week[k], { "text-anchor": "middle", "font-size": TYPE.small, class: "fig-t-muted" })).join("") + days.join("") + under.join("");
  });
  const h = 46 + rowH.reduce((p, q) => p + q, 0), bottom = py + h + 14, mid = W / 2;
  // The nail, the cord and the year on the top strip.
  const hang = el("path", { d: `M${mid - 60},${py}L${mid},${y0 + 11}L${mid + 60},${py}`, fill: "none", stroke: C.ink2, "stroke-width": 1.3 }) + el("circle", { cx: mid, cy: y0 + 11, r: 3.5, fill: C.ink2 });
  return svg(W, bottom + 4, two.join(" "), top.svg, table(y0, W, bottom - y0), hang, paper(m, py, w, h, 3), el("rect", { x: m + 0.5, y: py + 0.5, width: w - 1, height: 26, rx: 3, fill: R.cash }), text(mid, py + 18, "2027", { "text-anchor": "middle", "font-size": TYPE.title, class: "fig-t-strong", style: `fill:${C.paper}` }), ...sheets);
}
export default defineFigure({
  name: "renewal-calendar", title: { en: "The last day to cancel on a wall calendar", zh: "挂历上的最晚取消日" }, labels,
  params: { notice: { kind: "choice", label: { en: "Notice", zh: "提前多久通知" }, options: [90, 60, 30].map((v) => ({ value: v, label: { en: `${v} days`, zh: `${v} 天` } })), default: 90, control: "buttons" } },
  render: (st, lang) => render(st as State<P>, lang), describe: (st, lang) => says(Number((st as State<P>).p.notice), lang).join(" "),
});
