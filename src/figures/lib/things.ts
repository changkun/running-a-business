// Things a reader would hold or see: a sheet of paper with lines and amounts (an invoice, a
// bank statement, a receipt, a page of a contract), a table top to lay them on, and a few
// drawn objects. A figure asks for a sheet of a given width, reads its height and the place
// of each row, and then draws it, so two sheets can be laid side by side and aligned.

import { el, text, wrapText } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { measure } from "./cards.ts";

export interface Row {
  l: string;            // what the line says
  r?: string;           // its amount, set at the right edge
  tint?: string;        // a highlighter band of this color behind the line
  strong?: boolean;     // a total
  rule?: boolean;       // a thin rule above the line
  muted?: boolean;
  slot?: string;        // instead of a line: an empty dashed place in this color
}
export interface SheetOpts {
  from?: string;        // who the sheet comes from, small, above the title
  head: string;
  sub?: string;
  rows: Row[];
  torn?: boolean;       // a till receipt: the lower edge is torn
  size?: number;        // the size of the lines, TYPE.body unless the sheet is narrow
  height?: number;      // at least this high, to match the sheet beside it
}
export interface Sheet { h: number; mid: number[]; draw(x: number, y: number): string }

const PAD = 12, LINE = 16, ROW_GAP = 7;

export function sheet(w: number, o: SheetOpts): Sheet {
  const pad = w < 200 ? 9 : PAD, size = o.size ?? (w < 200 ? TYPE.small : TYPE.body), inner = w - 2 * pad;
  const head = wrapText(o.head, inner, TYPE.label), sub = o.sub ? wrapText(o.sub, inner, TYPE.small) : [];
  const yHead = pad + (o.from ? 14 : 0) + 13, ySub = yHead + (head.length - 1) * 17 + 16, yRule = ySub + (sub.length ? (sub.length - 1) * 14 + 8 : -6);
  let y = yRule + 7;
  const set = o.rows.map((r) => {
    const amount = r.r ? measure(r.r, size, r.strong) + 8 : 0, ls = wrapText(r.l, inner - amount, size), top = y, h = ls.length * LINE + ROW_GAP;
    y += h;
    return { r, ls, top, h };
  });
  const foot = o.torn ? 12 : 6, h = Math.max(o.height ?? 0, y + foot), mid = set.map((s) => s.top + s.h / 2);
  const draw = (x0: number, y0: number) => {
    const at = (x: number, yy: number, s: string, a: Record<string, string | number>) => text(x0 + x, y0 + yy, s, a);
    const n = Math.max(6, Math.round(w / 12)), teeth = Array.from({ length: n * 2 }, (_v, i) => `L${x0 + w - ((i + 1) * w) / (2 * n)},${y0 + h - (i % 2 ? 0 : 5)}`).join("");
    const shape = o.torn ? `M${x0},${y0}H${x0 + w}V${y0 + h}${teeth}Z` : `M${x0},${y0}H${x0 + w}V${y0 + h}H${x0}Z`;
    return [
      el("path", { d: shape, transform: "translate(2 3)", fill: C.ink, "fill-opacity": 0.09 }),
      el("path", { d: shape, fill: C.paper, stroke: C.rule, "stroke-width": 1 }),
      o.from ? at(pad, pad + 9, o.from, { "font-size": TYPE.small, class: "fig-t-muted" }) : "",
      ...head.map((s, i) => at(pad, yHead + i * 17, s, { "font-size": TYPE.label, class: "fig-t-strong" })),
      ...sub.map((s, i) => at(pad, ySub + i * 14, s, { "font-size": TYPE.small, class: "fig-t-muted" })),
      el("line", { x1: x0 + pad, x2: x0 + w - pad, y1: y0 + yRule, y2: y0 + yRule, stroke: C.ink2, "stroke-width": 1 }),
      ...set.map(({ r, ls, top, h: rh }) => {
        const cls = r.strong ? "fig-t-strong" : r.muted ? "fig-t-muted" : "fig-t", base = top + ROW_GAP / 2 + 12;
        return [
          r.rule ? el("line", { x1: x0 + pad, x2: x0 + w - pad, y1: y0 + top, y2: y0 + top, stroke: C.ink3, "stroke-width": 0.8 }) : "",
          r.tint ? el("rect", { x: x0 + 4, y: y0 + top + 1, width: w - 8, height: rh - 2, rx: 3, fill: r.tint, "fill-opacity": 0.2 }) : "",
          r.slot ? el("rect", { x: x0 + pad - 3, y: y0 + top + 2, width: inner + 6, height: rh - 4, rx: 3, fill: "none", stroke: r.slot, "stroke-width": 1.4, "stroke-dasharray": "4 3" }) : "",
          ...ls.map((s, i) => at(pad, base + i * LINE, s, r.slot ? { "font-size": size, fill: r.slot, class: "fig-t-strong" } : { "font-size": size, class: cls })),
          r.r ? at(w - pad, base + (ls.length - 1) * LINE, r.r, { "font-size": size, "text-anchor": "end", class: cls }) : "",
        ].join("");
      }),
    ].join("");
  };
  return { h, mid, draw };
}

// The table top the sheets lie on: a quiet panel over the figure's width.
export const table = (y: number, w: number, h: number): string => el("rect", { x: 0, y, width: w, height: h, rx: 8, fill: C.panel });

// Two sheets beside each other, or one under the other when `stack` is set, on a table top.
export function pair(w: number, y: number, a: SheetOpts, b: SheetOpts, stack = false): { svg: string; bottom: number; ax: number; bx: number; ay: number; by: number; sw: number; a: Sheet; b: Sheet } {
  const m = w < 480 ? 8 : 18, gap = w < 480 ? 8 : 26, sw = stack ? w - 2 * m : (w - 2 * m - gap) / 2;
  let A = sheet(sw, a), B = sheet(sw, b);
  if (!stack) { const h = Math.max(A.h, B.h); A = sheet(sw, { ...a, height: h }); B = sheet(sw, { ...b, height: h }); }
  const ax = m, ay = y + m, bx = stack ? m : m + sw + gap, by = stack ? ay + A.h + 14 : ay, bottom = by + B.h + m + 2;
  return { svg: table(y, w, bottom - y) + A.draw(ax, ay) + B.draw(bx, by), bottom, ax, bx, ay, by, sw, a: A, b: B };
}

// A person, head and shoulders, `s` px high, standing on (x, y).
export function person(x: number, y: number, s: number, color: string, opacity = 1): string {
  const r = s * 0.24, bw = s * 0.36;
  return el("g", { fill: color, "fill-opacity": opacity }, el("circle", { cx: x, cy: y - s + r, r }), el("path", { d: `M${x - bw},${y}v${-s * 0.18}a${bw},${s * 0.28} 0 0 1 ${2 * bw},0V${y}Z` }));
}

// A shop with an awning, `w` by `h`, its lower left corner at (x, y); dark when closed.
export function shop(x: number, y: number, w: number, h: number, color: string, closed = false): string {
  const aw = h * 0.28, n = 5, sw = w / n, top = y - h;
  return [
    el("rect", { x: x + w * 0.05, y: top + aw * 0.6, width: w * 0.9, height: h - aw * 0.6, fill: C.paper, stroke: C.ink3, "stroke-width": 1 }),
    el("rect", { x: x + w * 0.14, y: top + aw * 1.55, width: w * 0.38, height: h * 0.34, fill: closed ? C.ink3 : color, "fill-opacity": closed ? 0.35 : 0.22, stroke: C.ink3, "stroke-width": 0.8 }),
    el("rect", { x: x + w * 0.62, y: top + aw * 1.55, width: w * 0.22, height: h - aw * 1.55, fill: closed ? C.ink3 : C.paper, "fill-opacity": closed ? 0.35 : 1, stroke: C.ink3, "stroke-width": 0.8 }),
    ...Array.from({ length: n }, (_v, i) => el("path", { d: `M${x + i * sw},${top}h${sw}v${aw}a${sw / 2},${sw * 0.35} 0 0 1 ${-sw},0Z`, fill: closed ? C.ink3 : i % 2 ? C.paper : color, "fill-opacity": closed ? (i % 2 ? 0.2 : 0.5) : 1, stroke: closed ? C.ink3 : color, "stroke-width": 0.8 })),
  ].join("");
}
