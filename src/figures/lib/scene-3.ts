// Objects for the pictures of Principles 9 and the chapters on size and country: wrapped
// text at a place, a price tag on a string, a bundle of money, a counter with a clerk.

import { el, text, wrapText } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { wrap } from "./cards.ts";
import { person } from "./things.ts";

export interface Para { size?: number; cls?: string; fill?: string; mid?: boolean; lh?: number; strike?: string }
export const lineHeight = (o: Para = {}) => o.lh ?? (o.size ?? TYPE.body) + 4;
// Lines no wider than `w`, narrowed a little when the last would hold only one or two characters.
function broken(s: string, w: number, o: Para): string[] {
  const size = o.size ?? TYPE.body, bold = o.cls === "fig-t-strong";
  if (o.mid) return wrap(s, w, size, bold);
  let best = wrapText(s, w, size * (bold ? 1.05 : 1));
  const count = best.length;
  for (let k = 1; count > 1 && k <= 14 && best[count - 1].trim().length < 4; k++) {
    const next = wrapText(s, w * (1 - 0.02 * k), size * (bold ? 1.05 : 1));
    if (next.length > count) break;
    best = next;
  }
  return best;
}
export const paraHeight = (s: string, w: number, o: Para = {}) => (s ? broken(s, w, o).length * lineHeight(o) : 0);

// Text broken to `w`, its first line's top at y; centred on x when `mid` is set.
export function para(x: number, y: number, s: string, w: number, o: Para = {}): string {
  if (!s) return "";
  const size = o.size ?? TYPE.body, lh = lineHeight(o);
  const lines = broken(s, w, o).map((l, i) => text(x, y + size * 0.92 + i * lh, l, { "font-size": size, ...(o.fill ? { fill: o.fill } : {}), class: o.cls ?? "fig-t", ...(o.mid ? { "text-anchor": "middle" } : {}) })).join("");
  // The line through the words takes its color from the group that declares it.
  return o.strike ? el("g", { fill: o.strike, style: "text-decoration:line-through" }, lines) : lines;
}

// The outline of a price tag, hung by a string from (x + w/2, y - drop).
export function tag(x: number, y: number, w: number, h: number, drop = 14): string {
  const cx = x + w / 2, c = 12, d = `M${x + c},${y}H${x + w - c}L${x + w},${y + c}V${y + h}H${x}V${y + c}Z`;
  return el("path", { d, transform: "translate(2 3)", fill: C.ink, "fill-opacity": 0.09 }) + el("path", { d, fill: C.paper, stroke: C.ink3, "stroke-width": 1 }) +
    el("circle", { cx, cy: y + 8, r: 3, fill: C.panel, stroke: C.ink3 }) + el("path", { d: `M${cx},${y + 8}V${y - drop}`, stroke: C.ink2, "stroke-width": 1.2, fill: "none" });
}

// A bundle of bank notes, or its empty place when `gone` is set; `part` of its width is drawn.
export function bundle(x: number, y: number, w: number, h: number, color: string, part = 1, gone = false): string {
  const pw = w * part;
  if (gone) return el("rect", { x, y, width: pw, height: h, rx: 2, fill: "none", stroke: color, "stroke-width": 1.3, "stroke-dasharray": "3 2.5" });
  return el("rect", { x, y, width: pw, height: h, rx: 2, fill: color, "fill-opacity": 0.3, stroke: color, "stroke-width": 1 }) +
    (part > 0.62 ? el("rect", { x: x + w * 0.38, y, width: w * 0.24, height: h, fill: color, "fill-opacity": 0.75 }) : "");
}

// A counter with a sign, a window and a clerk behind it, `w` by `h`.
export function counter(x: number, y: number, w: number, h: number, color: string): string {
  const roof = 9, top = h - 14;
  return [
    el("rect", { x: x + 4, y: y + roof, width: w - 8, height: h - roof, fill: C.paper, stroke: C.ink3 }),
    el("rect", { x, y, width: w, height: roof, rx: 2, fill: color, "fill-opacity": 0.75 }),
    el("rect", { x: x + w * 0.16, y: y + roof + 6, width: w * 0.68, height: top - roof - 6, fill: color, "fill-opacity": 0.12, stroke: C.ink3, "stroke-width": 0.8 }),
    person(x + w / 2, y + top, (top - roof) * 0.82, C.ink2, 0.75),
    el("rect", { x: x - 1, y: y + top, width: w + 2, height: 6, rx: 1.5, fill: C.ink3 }),
  ].join("");
}
