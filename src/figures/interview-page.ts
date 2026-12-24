// Practice 1: a page of the interviewer's pad. Each answer stands under its question, and only
// the answers about what happened, what it cost and what was done are marked as evidence.
import { defineFigure, type Lang } from "bookkit/figures/types.ts";
import { el, svg } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { say } from "./lib/say.ts";
import { table } from "./lib/things.ts";
import { R } from "./lib/roles.ts";
import { measure } from "./lib/cards.ts";
import { block, lines, paper } from "./lib/scene-1.ts";

const labels = {
  zh: {
    s: "这一页有五个回答，后四个能当证据，第一个不能。", note: "涂了绿色的是证据。问过去发生的事，得到日期、小时和行动；问以后会不会用，得到的多半是礼貌。",
    head: "3 月 4 日，某事务所所有者，同行介绍",
    q: "你会不会用这样的软件？|上个月是怎么处理的？|花了几小时，几个人？|试过什么，为什么停下？|下周二一起看方案，可以吗？",
    a: "会，想法很好。|2 月底，有 9 位客户迟交单据。|一名员工用了约 12 小时催单。|共享表格，客户不填写。|可以，约好了。", t: "礼貌，不算证据|发生过的事|损失|试过的办法|采取的行动",
  },
  en: {
    s: "This page has five answers. The last four count as evidence, and the first does not.", note: "Evidence is marked in green. A question about the past brings a date, hours and actions. A question about future use mostly brings politeness.",
    head: "March 4, owner of a firm, introduced by a colleague in the trade",
    q: "Would you use software like this?|How did you handle it last month?|How many hours, how many people?|What did you try, and why did you stop?|Can we look at a proposal next Tuesday?",
    a: "Yes, great idea.|End of February, 9 clients were late with their documents.|One employee spent about 12 hours on reminders.|A shared spreadsheet; the clients did not fill it in.|Yes, agreed.", t: "Polite, not evidence|What happened|Loss|What they tried|Action taken",
  },
};
function render(W: number, lang: Lang): string {
  const L = labels[lang], top = say([L.s, L.note], W), narrow = W < 480, m = narrow ? 8 : 26, y0 = top.bottom + 12, x = m, w = W - 2 * m, pad = narrow ? 12 : 22, tagW = narrow ? 70 : 132, inner = w - 2 * pad - tagW - 10, LH = 23;
  const q = L.q.split("|"), a = L.a.split("|"), t = L.t.split("|"), head = block(x + pad, y0 + m + 44, L.head, w - 2 * pad, { size: TYPE.label, cls: "fig-t-strong", lh: LH });
  let y = head.bottom, low = 0;
  const rows = q.map((s, i) => {
    const ask = block(x + pad, y, s, inner, { cls: "fig-t-muted", lh: LH }), ans = block(x + pad + 10, ask.bottom, a[i], inner - 10, { size: TYPE.label, cls: i ? "fig-t" : "fig-t-muted", lh: LH }), h = (ans.n - 1) * LH;
    const mark = i ? el("rect", { x: x + pad + 4, y: ask.bottom - 15, width: Math.min(inner + 2, 12 + Math.max(...lines(a[i], inner - 10, TYPE.label).map((l) => measure(l, TYPE.label)))), height: h + 19, rx: 4, fill: R.gain, "fill-opacity": 0.2 }) : "";
    const tag = block(x + w - pad - tagW + 6, ask.bottom, t[i], tagW - 6, { size: narrow ? TYPE.small : TYPE.body, cls: i ? "fig-t-strong" : "fig-t-muted", lh: 15 });
    y = Math.max(ans.bottom, ans.bottom + Math.ceil((tag.bottom - 15 - ans.bottom + 8) / LH) * LH);
    low = tag.bottom + 6;
    return mark + ask.svg + ans.svg + tag.svg;
  });
  const h = Math.max(y - 6, low - 10) - (y0 + m), py = y0 + m, rings = Math.floor((w - 24) / 22), gap = (w - 24) / rings;
  const ruled = Array.from({ length: Math.floor((h - 51) / LH) + 1 }, (_v, i) => el("line", { x1: x + 1, x2: x + w - 1, y1: py + 50 + i * LH, y2: py + 50 + i * LH, stroke: C.grid, "stroke-width": 1 }));
  const bound = Array.from({ length: rings + 1 }, (_v, i) => el("circle", { cx: x + 12 + i * gap, cy: py + 11, r: 3, fill: C.panel, stroke: C.ink3, "stroke-width": 0.8 }) + el("path", { d: `M${x + 12 + i * gap},${py + 11}v-15`, stroke: C.ink2, "stroke-width": 2, "stroke-linecap": "round" }));
  const mx = x + w - pad - tagW - 4, margin = el("line", { x1: mx, x2: mx, y1: head.bottom - LH + 6, y2: py + h, stroke: C.c5, "stroke-width": 0.8, "stroke-opacity": 0.6 });
  return svg(W, py + h + m + 4, `${L.s} ${L.note}`, top.svg, table(y0, W, h + 2 * m), paper(x, py, w, h, 4), ...ruled, margin, ...bound, head.svg, ...rows);
}
export default defineFigure({ name: "interview-page", title: { en: "A page of interview notes", zh: "访谈记录的一页" }, labels, params: {}, render: (st, lang) => render(st.w, lang), describe: (_st, lang) => `${labels[lang].s} ${labels[lang].note}` });
