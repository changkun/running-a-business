// Case 7: what each check relied on. Three chains lead down from those who checked to
// those who supplied the papers or the message, and none of them reaches the bank.
import { defineFigure, type Lang } from "bookkit/figures/types.ts";
import { el, svg, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { say } from "./lib/say.ts";
import { R } from "./lib/roles.ts";
import { EDGE, PAD_X, arrow, box, boxHeight, markers, measure, setLines, wrap, type Line } from "./lib/cards.ts";

interface Node { col: number; row: number; name: string; note?: string }
interface Link { col: number; from: number; to: number; label: string }
const labels = {
  zh: { s: "每一层都依靠别人交来的文件或消息，没有一层直接去看钱在不在。", note: "箭头从检查的人指向他们依据的来源。", check: "检查的人", source: "说法从这里来", gap: "没有一层直接问到这里", bank: "银行：钱在不在", bankNote: "公司说，信托账户里有\u00a019\u00a0亿欧元。\u200b这个账户从来没有存在过。" },
  en: { s: "Each layer relied on papers or messages handed over by others. None looked directly at whether the money was there.", note: "The arrows lead from those who checked to what they relied on.", check: "Those who checked", source: "Where the claims came from", gap: "None of them asked here", bank: "The bank: is the money there?", bankNote: "The company said that the trust accounts held €1.9 billion. These accounts never existed." },
};
const NODES: Record<Lang, Node[]> = {
  zh: [{ col: 0, row: 0, name: "监事会" }, { col: 1, row: 0, name: "BaFin", note: "监管机构，禁止做空" }, { col: 2, row: 0, name: "DPR", note: "私人机构，检查账目" }, { col: 0, row: 1, name: "审计所 EY" }, { col: 1, row: 1, name: "检察院" }, { col: 0, row: 2, name: "受托人" }, { col: 1, row: 2, name: "Wirecard 的\u200b律师" }, { col: 2, row: 2, name: "Wirecard" }],
  en: [{ col: 0, row: 0, name: "Supervisory board" }, { col: 1, row: 0, name: "BaFin", note: "financial supervisor, banned short selling" }, { col: 2, row: 0, name: "DPR", note: "private body, checked the accounts" }, { col: 0, row: 1, name: "Auditor EY" }, { col: 1, row: 1, name: "Public prosecutor" }, { col: 0, row: 2, name: "Trustee" }, { col: 1, row: 2, name: "Wirecard’s lawyers" }, { col: 2, row: 2, name: "Wirecard" }],
};
const LINKS: Record<Lang, Link[]> = {
  zh: [{ col: 0, from: 0, to: 1, label: "审计意见" }, { col: 0, from: 1, to: 2, label: "余额确认" }, { col: 1, from: 0, to: 1, label: "转来的消息" }, { col: 1, from: 1, to: 2, label: "消息，没有先核实" }, { col: 2, from: 0, to: 2, label: "公司自愿\u200b交来的资料" }],
  en: [{ col: 0, from: 0, to: 1, label: "audit opinion" }, { col: 0, from: 1, to: 2, label: "confirmation of the balance" }, { col: 1, from: 0, to: 1, label: "information passed on" }, { col: 1, from: 1, to: 2, label: "information, not verified first" }, { col: 2, from: 0, to: 2, label: "papers it chose to supply" }],
};
function render(W: number, uid: string, lang: Lang): string {
  const L = labels[lang], top = say([L.s, L.note], W), gapX = W < 480 ? 12 : 34, bw = (W - 8 - 2 * gapX) / 3, cx = (c: number) => 4 + bw / 2 + c * (bw + gapX);
  // On a phone the arrows stand left of the middle, so that their labels have room.
  const ax = (c: number) => cx(c) - (W < 480 ? bw * 0.24 : 0);
  const lines = (n: Node): Line[] => [{ s: n.name, kind: "name", size: W < 480 ? TYPE.body : undefined }, { s: n.note ?? "", kind: "note", size: TYPE.small }];
  const set = NODES[lang].map((n) => ({ n, set: setLines(lines(n), bw - 2 * PAD_X) }));
  const height = [0, 1, 2].map((row) => Math.max(...set.filter((s) => s.n.row === row).map((s) => boxHeight(s.set))));
  // The space between two rows holds the label of the arrow, wrapped beside it.
  const beside = W < 480 ? bw * 0.74 - 6 : bw / 2 - 10, wrapped = LINKS[lang].map((l) => ({ l, t: wrap(l.label, beside, TYPE.small) }));
  const between = Math.max(...wrapped.filter((x) => x.l.to - x.l.from === 1).map((x) => x.t.length * 14)) + 24;
  const y0 = top.bottom + 34, y = [y0, y0 + height[0] + between, y0 + height[0] + between + height[1] + between];
  const bandTop = y[2] - 10, bandEnd = y[2] + height[2] + 26, bankY = bandEnd + 50;
  const bank = setLines([{ s: L.bank, kind: "name" }, { s: L.bankNote, kind: "note" }], W - 40), bankH = boxHeight(bank);
  const dashed = (c: number) => el("line", { x1: ax(c), x2: ax(c), y1: bandEnd + 4, y2: bandEnd + 18, stroke: EDGE, "stroke-width": 1.4, "stroke-dasharray": "3 3" });
  return svg(W, bankY + bankH + 6, `${L.s} ${L.note}`, markers(uid, { e: EDGE }), top.svg,
    text(4, y0 - 12, L.check, { "font-size": TYPE.small, class: "fig-t-muted" }),
    el("rect", { x: 0.5, y: bandTop, width: W - 1, height: bandEnd - bandTop, rx: 9, fill: R.other, "fill-opacity": 0.13 }),
    text(W / 2, bandEnd - 9, L.source, { "text-anchor": "middle", "font-size": TYPE.small, class: "fig-t" }),
    ...wrapped.map(({ l, t }) => {
      const a = y[l.from] + height[l.from] + 2, b = y[l.to] - 3, mid = (a + b) / 2 - (t.length * 14) / 2 + 10;
      return arrow(ax(l.col), a, ax(l.col), b, uid, "e", EDGE, 1.5) + t.map((s, i) => text(ax(l.col) + 7, mid + i * 14, s, { "font-size": TYPE.small, class: "fig-t-muted" })).join("");
    }),
    ...set.map(({ n, set: s }) => box(cx(n.col) - bw / 2, y[n.row], bw, height[n.row], s, { stroke: n.row === 2 ? R.other : R.cash, fill: C.paper, valign: "middle", sw: 1.4 })),
    dashed(0), dashed(1), dashed(2),
    text(W / 2, bandEnd + 36, L.gap, { "text-anchor": "middle", "font-size": TYPE.body, class: "fig-t-strong", fill: R.loss }),
    el("rect", { x: 4, y: bankY, width: W - 8, height: bankH, rx: 7, fill: "none", stroke: R.loss, "stroke-width": 1.5, "stroke-dasharray": "6 4" }),
    box(4, bankY, W - 8, bankH, bank, { stroke: "none" }));
}
export default defineFigure({ name: "wirecard-sources", title: { en: "What each check relied on", zh: "每一层检查依据什么" }, labels, params: {}, render: (st, lang) => render(st.w, st.uid, lang), describe: (_st, lang) => { const L = labels[lang], N = NODES[lang], at = (c: number, r: number) => N.find((n) => n.col === c && n.row === r)!.name.replace(/\u200b/g, ""); return `${L.s} ${LINKS[lang].map((l) => `${at(l.col, l.from)} → ${at(l.col, l.to)} (${l.label.replace(/\u200b/g, "")})`).join("; ")}. ${L.gap}: ${L.bankNote}`; } });
