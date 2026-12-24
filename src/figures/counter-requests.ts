// Practice 17: a customer asks for something at the counter. The reply the employee may give
// on the spot stands beside what arrives on the owner's phone, for one request of each level.
import { defineFigure, type Lang, type State } from "bookkit/figures/types.ts";
import { el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { person } from "./lib/things.ts";
import { bubble, para } from "./lib/scene-2.ts";

type P = { ask: string };
const ASKS = ["prepaid", "month", "more", "two", "clause"], LEVEL = [0, 1, 2, 2, 3];
// Per request, in the order of ASKS: what the customer asks, the reply, the message, the sentence.
const labels = {
  zh: {
    ask: "我预付一年，能便宜多少？|请退我一个月的费用。|退一个月的费用不够，请多退一些。|我签两年，能便宜多少？|合同里的责任条款要改。",
    reply: "可以便宜 8.3%。|可以，现在就退。|我先问过 owner，再答复您。|我先问过 owner，再答复您。|这一条由 owner 决定。",
    msg: "|本周退款：一位客户，一个月的费用。|客户要退的\u200b超过一个月的费用。\u200b我的方案和理由\u200b写在下面。|客户愿意签两年，我想给\u00a010%\u00a0的折扣。\u200b理由写在下面。|客户要改责任条款。\u200b合同在附件里。",
    s: "预付一年的折扣，报价的人当场答复，owner 什么也不会收到。|退一个月的费用，客服当场答复，owner 当周收到通知。|退款超过一个月的费用，客服要等 owner 同意才能答复。|签两年的折扣，报价的人要等 owner 同意才能答复。|改合同的责任条款，只有 owner 能决定。",
    level: "甲：自己决定，不用报告|乙：自己决定，当周告诉 owner|丙：owner 同意后再做|丁：owner 决定", note: "换一个请求，对照柜台上的答复和 owner 手机上的消息。", customer: "客户", staff: "员工", phone: "owner 的手机", none: "没有消息", read: "不用答复", yes: "同意", no: "不同意", decide: "等你决定",
  },
  en: {
    ask: "How much off if I pay a year in advance?|Please refund me one month’s fee.|One month’s fee is not enough. Please refund more.|How much off if I sign for two years?|I need a change to the liability terms.",
    reply: "I can take 8.3% off.|Yes, I’ll refund it now.|I’ll ask the owner first and get back to you.|I’ll ask the owner first and get back to you.|The owner decides on that.",
    msg: "|Refund this week: one customer, one month’s fee.|A customer wants more than one month’s fee back. My plan and reasons are below.|A customer would sign for two years. I’d like to give 10% off. My reasons are below.|A customer wants to change the liability terms. Contract attached.",
    s: "The person who quotes answers at once about the discount for a year in advance, and the owner receives nothing.|Customer support refunds one month’s fee at once, and the owner is told within the week.|For a refund above one month’s fee, customer support has to wait for the owner’s consent.|For the discount on a two-year contract, the person who quotes has to wait for the owner’s consent.|Only the owner can decide on a change to the liability terms.",
    level: "A: decide yourself, no need to report|B: decide yourself, tell the owner within the week|C: act once the owner agrees|D: the owner decides", note: "Choose another request and compare the reply at the counter with the message on the owner’s phone.", customer: "Customer", staff: "Employee", phone: "The owner’s phone", none: "No message", read: "No reply needed", yes: "Agree", no: "Decline", decide: "Waiting for you",
  },
};
const pick = (s: string, i: number) => s.split("|")[i];
const says = (p: P, lang: Lang) => [pick(labels[lang].s, Math.max(0, ASKS.indexOf(p.ask))), labels[lang].note];
function render(st: State<P>, lang: Lang): string {
  const W = st.w, L = labels[lang], i = Math.max(0, ASKS.indexOf(st.p.ask)), lv = LEVEL[i], wait = lv > 1, ss = says(st.p, lang), top = say(ss, W), narrow = W < 480, y0 = top.bottom + 12;
  const room = narrow ? W : W - 216, floor = y0 + (narrow ? 218 : 262), out: string[] = [], tone = wait ? R.other : R.gain;
  const cx = narrow ? 46 : 70, ex = narrow ? 238 : room * 0.68, c1 = narrow ? 128 : room * 0.38, c2 = room - (narrow ? 14 : 20), ch = 78, ph = narrow ? 86 : 112, bw = narrow ? 152 : 200, bb = floor - (narrow ? 142 : 166);
  // Panel, floor, the customer, the employee behind the counter with the sign on it.
  out.push(el("rect", { x: 0, y: y0, width: room, height: floor - y0 + 26, rx: 8, fill: C.panel }), el("path", { d: `M0,${floor}H${room}v18a8,8 0 0 1 -8,8H8a8,8 0 0 1 -8,-8Z`, fill: C.ink3, "fill-opacity": 0.3 }));
  out.push(person(cx, floor, ph + 10, C.ink2, 0.8), person(ex, floor - ch, narrow ? 58 : 76, R.cash));
  out.push(el("rect", { x: c1, y: floor - ch, width: c2 - c1, height: ch, fill: C.paper, stroke: C.ink2 }), el("rect", { x: c1 - 7, y: floor - ch - 7, width: c2 - c1 + 14, height: 9, rx: 2, fill: C.ink2 }));
  const inner = c2 - c1 - 22, sign = para(0, 0, pick(L.level, lv), inner, { strong: true }), sy = floor - ch / 2 + 5 - ((sign.lines - 1) * 16) / 2;
  out.push(para((c1 + c2) / 2, sy, pick(L.level, lv), inner, { strong: true, anchor: "middle" }).svg);
  const head = narrow ? 58 : 76;
  out.push(bubble(narrow ? 6 : 14, bb - (narrow ? 0 : 6), bw, pick(L.ask, i), cx + 8, floor - ph - 14), bubble(narrow ? W - 6 - bw : room - 14 - bw, bb, bw, pick(L.reply, i), ex, floor - ch - head - 5, tone, tone));
  // The owner's phone.
  const pw = narrow ? 216 : 190, h = narrow ? 212 : 288, px = narrow ? (W - pw) / 2 : W - pw - 6, py = narrow ? floor + 42 : y0, m = 9;
  out.push(el("rect", { x: px, y: py, width: pw, height: h, rx: 22, fill: C.ink2 }), el("rect", { x: px + m, y: py + m, width: pw - 2 * m, height: h - 2 * m, rx: 14, fill: C.paper }), el("rect", { x: px + pw / 2 - 24, y: py + m + 6, width: 48, height: 7, rx: 3.5, fill: C.ink2 }));
  out.push(text(px + pw / 2, py + m + 34, L.phone, { "font-size": TYPE.body, "text-anchor": "middle", class: "fig-t-strong" }), el("line", { x1: px + m, x2: px + pw - m, y1: py + m + 44, y2: py + m + 44, stroke: C.rule }));
  const msg = pick(L.msg, i), mx = px + m + 10, mw = pw - 2 * m - 20, my = py + m + 58;
  if (!msg) out.push(text(px + pw / 2, py + h / 2 + 14, L.none, { "font-size": TYPE.body, "text-anchor": "middle", class: "fig-t-muted" }));
  else {
    const q = para(mx + 9, my + 18, msg, mw - 18), mh = q.lines * 16 + 14;
    out.push(el("rect", { x: mx, y: my, width: mw, height: mh, rx: 9, fill: tone, "fill-opacity": 0.16 }), q.svg);
    const by = my + mh + 10, button = (x: number, w: number, s: string, on: boolean) => el("rect", { x, y: by, width: w, height: 27, rx: 13, fill: on ? tone : "none", stroke: tone, "stroke-width": 1.3 }) + text(x + w / 2, by + 18, s, { "font-size": TYPE.body, "text-anchor": "middle", ...(on ? { fill: C.paper, "font-weight": 700 } : { class: "fig-t" }) });
    out.push(lv === 1 ? text(px + pw / 2, by + 14, L.read, { "font-size": TYPE.small, "text-anchor": "middle", class: "fig-t-muted" }) : lv === 2 ? button(mx, mw / 2 - 4, L.yes, true) + button(mx + mw / 2 + 4, mw / 2 - 4, L.no, false) : button(mx, mw, L.decide, true));
  }
  const bottom = Math.max(floor + 26, py + h);
  return svg(W, bottom + 4, ss.join(" "), top.svg, ...out);
}
export default defineFigure({
  name: "counter-requests", title: { en: "Requests at the counter and on the owner’s phone", zh: "柜台上的请求和 owner 的手机" }, labels,
  params: { ask: { kind: "choice", label: { en: "The customer asks for", zh: "客户的请求" }, options: [{ value: "prepaid", label: { en: "discount, a year in advance", zh: "预付一年的折扣" } }, { value: "month", label: { en: "refund, one month", zh: "退一个月的费用" } }, { value: "more", label: { en: "refund, more than a month", zh: "退得更多" } }, { value: "two", label: { en: "discount, two years", zh: "签两年的折扣" } }, { value: "clause", label: { en: "change to the contract", zh: "改合同条款" } }], default: "more", control: "buttons" } },
  render: (st, lang) => render(st as State<P>, lang), describe: (st, lang) => says((st as State<P>).p, lang).join(" "),
});
