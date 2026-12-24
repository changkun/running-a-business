// Transfer 1: the same sales email on a screen in Germany and in Sweden. German law asks for
// something that has to exist before the email, Swedish law for a line inside it.
import { defineFigure, type Lang } from "bookkit/figures/types.ts";
import { el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { para, paraHeight } from "./lib/scene-3.ts";

const labels = {
  zh: { s: "同一封推销邮件，德国看发信之前有没有同意，瑞典看信里能不能退订。", note: "框出来的是法律要看的地方：在德国，它在邮件外面，在瑞典，它在邮件里面。", de: "德国的一家公司", se: "瑞典的一家公司", before: "发信之前", deNeed: "对方明确同意收信", deHas: "没有", seNeed: "通常不需要对方同意", mail: "收件箱", from: "发件人：软件公司", to: "收件人：公司邮箱", subject: "介绍一款软件", stop: "不想再收到？点这里退订", bad: "违法", good: "可以发", deDo: "先参加行业活动认识客户，得到同意以后再写", seDo: "直接写信，每封都留退订", act: "做法" },
  en: { s: "For the same sales email, Germany looks at consent before it is sent, and Sweden at the way to unsubscribe inside it.", note: "The outlined place is what the law looks at. In Germany it lies outside the email, in Sweden inside it.", de: "A company in Germany", se: "A company in Sweden", before: "Before sending", deNeed: "The company’s express consent", deHas: "Missing", seNeed: "Consent usually not needed", mail: "Inbox", from: "From: a software company", to: "To: the company address", subject: "About our software", stop: "No more emails? Unsubscribe here", bad: "Against the law", good: "Allowed", deDo: "Meet customers at industry events, and write after they agree", seDo: "Write directly, with a way to unsubscribe in every email", act: "What to do" },
};
function render(W: number, lang: Lang): string {
  const l = labels[lang], top = say([l.s, l.note], W), stack = W < 560, gap = 26, w = stack ? W : (W - gap) / 2;
  const scene = (x: number, y: number, de: boolean): { svg: string; h: number } => {
    const color = de ? R.loss : R.gain, sx = x + 16, sw = w - 32, y1 = y + 26, slot = 38, y2 = y1 + slot + 16, sh = 178, side = 40, mx = sx + 8 + side, mw = sw - 16 - side, my = y2 + 8, base = y2 + sh;
    const doIt = de ? l.deDo : l.seDo, dx = lang === "zh" ? 44 : 84, dh = paraHeight(doIt, w - dx - 6), h = base + 24 + Math.max(16, dh) - y;
    return { h, svg: [
      text(x + 4, y + 13, de ? l.de : l.se, { "font-size": TYPE.label, class: "fig-t-strong" }),
      // What has to exist before the email goes out.
      el("rect", { x: sx, y: y1, width: sw, height: slot, rx: 4, fill: C.paper, stroke: de ? color : C.rule, "stroke-width": de ? 2 : 1, "stroke-dasharray": de ? "5 4" : "" }),
      text(sx + 10, y1 + 15, l.before, { "font-size": TYPE.small, class: "fig-t-muted" }), text(sx + 10, y1 + 31, de ? l.deNeed : l.seNeed, { "font-size": TYPE.body, class: de ? "fig-t-strong" : "fig-t" }),
      de ? text(sx + sw - 10, y1 + 31, l.deHas, { "font-size": TYPE.body, "text-anchor": "end", class: "fig-t-strong", fill: color }) : "",
      // The computer with the open message.
      el("rect", { x: sx - 6, y: y2 - 6, width: sw + 12, height: sh + 6, rx: 8, fill: C.ink3 }), el("rect", { x: sx, y: y2, width: sw, height: sh - 6, rx: 3, fill: C.panel }),
      el("path", { d: `M${x},${base}H${x + w}l-8,9H${x + 8}Z`, fill: C.ink2 }),
      ...[0, 1, 2, 3].map((i) => el("rect", { x: sx + 7, y: my + 4 + i * 20, width: side - 8, height: 13, rx: 2, fill: i ? C.rule : R.cash, "fill-opacity": i ? 0.6 : 0.55 })),
      el("rect", { x: mx, y: my, width: mw, height: sh - 22, rx: 3, fill: C.paper, stroke: C.rule }),
      text(mx + 10, my + 18, l.subject, { "font-size": TYPE.label, class: "fig-t-strong" }), text(mx + 10, my + 35, l.from, { "font-size": TYPE.small, class: "fig-t-muted" }), text(mx + 10, my + 50, l.to, { "font-size": TYPE.small, class: "fig-t-muted" }),
      el("line", { x1: mx + 10, x2: mx + mw - 10, y1: my + 58, y2: my + 58, stroke: C.rule }),
      ...[0.95, 0.88, 0.6].map((f, i) => el("rect", { x: mx + 10, y: my + 68 + i * 12, width: (mw - 20) * f, height: 5, rx: 2.5, fill: C.rule })),
      el("rect", { x: mx + 6, y: my + 105, width: mw - 12, height: 21, rx: 3, fill: de ? "none" : color, "fill-opacity": 0.14, stroke: de ? "none" : color, "stroke-width": 2, "stroke-dasharray": "5 4" }),
      text(mx + 12, my + 120, l.stop, { "font-size": TYPE.small, class: de ? "fig-t-muted" : "fig-t-strong" }),
      text(mx + 12, my + 146, de ? l.bad : l.good, { "font-size": TYPE.label, class: "fig-t-strong", fill: color }),
      text(x + 4, base + 32, l.act, { "font-size": TYPE.body, class: "fig-t-muted" }), para(x + dx, base + 21, doIt, w - dx - 6),
    ].join("") };
  };
  const y = top.bottom + 14, a = scene(0, y, true), b = scene(stack ? 0 : w + gap, stack ? y + a.h + 22 : y, false);
  return svg(W, stack ? y + a.h + 22 + b.h + 6 : y + Math.max(a.h, b.h) + 6, `${l.s} ${l.note}`, top.svg, a.svg, b.svg);
}
export default defineFigure({ name: "one-mail-two-rules", title: { en: "One sales email in two countries", zh: "一封推销邮件，两国的规则" }, labels, params: {}, render: (st, lang) => render(st.w, lang), describe: (_st, lang) => `${labels[lang].s} ${labels[lang].note}` });
