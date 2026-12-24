// Practice 18: the page of the decision record as written on March 1, and the remarks added at
// the review on July 1 in a second color, each beside the entry it answers.
import { defineFigure, type Lang, type State } from "bookkit/figures/types.ts";
import { el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { say } from "./lib/say.ts";
import { measure, wrap } from "./lib/cards.ts";
import { R } from "./lib/roles.ts";
import { table } from "./lib/things.ts";
import { para } from "./lib/scene-2.ts";

type P = { page: string };
// The entries and, in the same order, the remark on each; an empty place has no remark.
const labels = {
  zh: {
    title: "给老客户涨价", date: "3 月 1 日写下", review: "7 月 1 日复查",
    names: "背景|依据||不确定|预期|把握|停止条件",
    entries: "不算获客费用，每月亏损\u00a013,000\u00a0欧|已通知 20 个老客户，1 个离开|竞争者的价格约 125 欧|20 个太少，大客户还没有问过|到 7 月 1 日剩约\u00a081\u00a0个老客户，每月毛利约\u00a07,300\u00a0欧|80% 的把握，剩下至少 67 个|4 月底离开超过 22 个，就停下来",
    remarks: "|与结果一致，因涨价离开的很少|没有想到：它\u00a05\u00a0月也涨价，涨到\u00a0140\u00a0欧|下次先问最大的五个客户|剩 84 个，7,560 欧，比预期好||",
    end: "决定的方法合理，结果好于预期，其中一部分是运气。",
    s: "3 月 1 日的页面上只写了竞争者现在的价格，没有写它会不会涨价。", note: "橙色的字是 7 月 1 日加上的，写在它回答的那一条旁边。原来的字没有改。", s1: "决定当天写下的一页：预计 7 月 1 日剩约 81 个老客户，有 80% 的把握至少剩 67 个。", n1: "这时还不知道结果。换到 7 月 1 日，看复查时在哪几条旁边加了字。",
  },
  en: {
    title: "Raise the price for existing customers", date: "Written on March 1", review: "Review on July 1",
    names: "Background|Based on||Uncertain|Expected|How sure|Stop rule",
    entries: "A loss of 13,000 euros a month before the cost of winning customers|20 existing customers were notified, 1 left|The competitor’s price is about 125 euros|20 are too few. The large customers have not been asked yet|About 81 existing customers remain on July 1, with 7,300 euros of gross margin a month|80% sure that at least 67 remain|Stop if more than 22 have left by the end of April",
    remarks: "|This was right: few left because of the increase|We did not think of this: it raised its price in May too, to 140 euros|Next time, ask the five largest customers first|84 remain, 7,560 euros. Better than expected||",
    end: "The way we decided was sound. The result was better than expected, and part of that was luck.",
    s: "On March 1 the page gave only the competitor’s present price. It did not say whether that price might go up.", note: "The orange remarks were added on July 1, each beside the entry it answers. The original text has not been changed.", s1: "The page as written on the day of the decision: about 81 customers expected on July 1, and 80% sure of at least 67.", n1: "The result is not known yet. Switch to July 1 to see beside which entries the review added remarks.",
  },
};
const says = (p: P, lang: Lang) => { const L = labels[lang]; return p.page === "march" ? [L.s1, L.n1] : [L.s, L.note]; };
function render(st: State<P>, lang: Lang): string {
  const W = st.w, L = labels[lang], july = st.p.page !== "march", ss = says(st.p, lang), top = say(ss, W), narrow = W < 480, y0 = top.bottom + 12, m = narrow ? 8 : 18, x0 = m, w = W - 2 * m, py = y0 + m + 8;
  const names = L.names.split("|"), entries = L.entries.split("|"), remarks = L.remarks.split("|"), pen = R.other, LH = 21, body: string[] = [], pad = narrow ? 12 : 20;
  const nx = x0 + pad, ex = nx + (narrow ? (lang === "zh" ? 58 : 74) : 80), rx = narrow ? ex : x0 + w * 0.6, ew = (narrow ? x0 + w - pad : rx - 34) - ex, rw = x0 + w - pad - rx;
  // Every line stands on a ruled line; a remark takes the lines beside its entry, or the ones under it.
  const first = py + 88;
  let y = first;
  entries.forEach((s, i) => {
    const e = para(ex, y, s, ew, { lh: LH }), n = e.lines;
    body.push(names[i] ? text(nx, y, names[i], { "font-size": TYPE.body, class: "fig-t-strong" }) : "", e.svg);
    let used = n;
    if (remarks[i]) {
      const ry = narrow ? y + n * LH : y, r = para(rx, ry, remarks[i], rw, { lh: LH, color: pen, strong: true });
      used = narrow ? n + r.lines : Math.max(n, r.lines);
      const from = ex + measure(wrap(s, ew)[0]) + 8;
      if (july) body.push(r.svg, el("path", { d: narrow ? `M${rx - 14},${ry - 15}v11h9` : `M${from},${y - 4}H${rx - 8}`, fill: "none", stroke: pen, "stroke-width": 1.3, ...(narrow ? {} : { "stroke-dasharray": "1.5 4" }) }));
    }
    y += used * LH;
  });
  const end = para(nx, y + LH, L.end, w - 2 * pad, { lh: LH, color: pen, strong: true }), lastY = y + end.lines * LH, h = lastY + 22 - py;
  const rings = Math.floor(w / 24), page = [
    el("rect", { x: x0 + 3, y: py + 4, width: w, height: h, rx: 4, fill: C.ink, "fill-opacity": 0.09 }), el("rect", { x: x0, y: py, width: w, height: h, rx: 4, fill: C.paper, stroke: C.rule }),
    ...Array.from({ length: Math.round((lastY - first) / LH) + 1 }, (_v, i) => el("line", { x1: x0 + 8, x2: x0 + w - 8, y1: first + 6 + i * LH, y2: first + 6 + i * LH, stroke: C.grid, "stroke-width": 1 })),
    ...Array.from({ length: rings }, (_v, i) => { const x = x0 + 12 + (i * (w - 24)) / (rings - 1); return el("circle", { cx: x, cy: py + 10, r: 3.2, fill: C.panel, stroke: C.ink3, "stroke-width": 0.8 }) + el("path", { d: `M${x},${py + 9}v-10a3,5 0 0 1 5,0`, fill: "none", stroke: C.ink2, "stroke-width": 1.6 }); }),
    text(nx, py + 38, L.title, { "font-size": TYPE.title, class: "fig-t-strong" }), text(narrow ? nx : ex, py + 60, L.date, { "font-size": TYPE.body, class: "fig-t-muted" }),
    july ? text(narrow ? x0 + w - pad : rx, py + 60, L.review, { "font-size": TYPE.body, "text-anchor": narrow ? "end" : "start", fill: pen, "font-weight": 600 }) : "",
    el("line", { x1: x0 + 8, x2: x0 + w - 8, y1: py + 69, y2: py + 69, stroke: C.ink2 }),
  ];
  return svg(W, py + h + m + 6, ss.join(" "), top.svg, table(y0, W, py + h + m - y0), ...page, ...body, july ? end.svg : "");
}
export default defineFigure({
  name: "decision-page", title: { en: "A page of the decision record", zh: "决策记录的一页" }, labels,
  params: { page: { kind: "choice", label: { en: "The page on", zh: "看哪一天的页面" }, options: [{ value: "march", label: { en: "March 1", zh: "3 月 1 日" } }, { value: "july", label: { en: "July 1", zh: "7 月 1 日" } }], default: "july", control: "buttons" } },
  render: (st, lang) => render(st as State<P>, lang), describe: (st, lang) => says((st as State<P>).p, lang).join(" "),
});
