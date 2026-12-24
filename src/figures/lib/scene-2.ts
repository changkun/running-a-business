// Drawn pieces for the scenes in the practice chapters: bundles of notes, a price tag on a
// string, a line of small text that wraps and may be centred.
import { el, text } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { measure, wrap } from "./cards.ts";

export interface TextOpts { size?: number; strong?: boolean; muted?: boolean; color?: string; anchor?: "start" | "middle" | "end"; lh?: number }
const cls = (o: TextOpts) => (o.strong ? "fig-t-strong" : o.muted ? "fig-t-muted" : "fig-t");
// Text wrapped to `max` px, its first baseline at y; the bottom of the block comes back too.
export function para(x: number, y: number, s: string, max: number, o: TextOpts = {}): { svg: string; lines: number; bottom: number } {
  const size = o.size ?? TYPE.body, lh = o.lh ?? size + 4, ls = wrap(s, max, size, o.strong);
  const svg = ls.map((l, i) => text(x, y + i * lh, l, { "font-size": size, "text-anchor": o.anchor ?? "start", class: cls(o), ...(o.color ? { fill: o.color } : {}) })).join("");
  return { svg, lines: ls.length, bottom: y + (ls.length - 1) * lh + 4 };
}

// A bundle of banknotes seen from the side, `part` of its full width, on (x, y) as lower left.
export function bundle(x: number, y: number, w: number, h: number, color: string, part = 1): string {
  const ww = w * part;
  return [
    el("rect", { x, y: y - h, width: ww, height: h - 1.5, rx: 1.5, fill: C.paper, stroke: color, "stroke-width": 1 }),
    el("rect", { x, y: y - h, width: ww, height: h - 1.5, rx: 1.5, fill: color, "fill-opacity": 0.3 }),
    ...[0.36, 0.64].map((t) => el("line", { x1: x + 2, x2: x + ww - 2, y1: y - h + (h - 1.5) * t, y2: y - h + (h - 1.5) * t, stroke: color, "stroke-width": 0.6, "stroke-opacity": 0.6 })),
    part > 0.7 ? el("rect", { x: x + w * 0.4, y: y - h, width: w * 0.2, height: h - 1.5, fill: color, "fill-opacity": 0.75 }) : "",
  ].join("");
}

// A price tag: a card with cut upper corners, centred on x, its upper edge at y. The string
// runs from the card to the thing it prices, along the points of `to`.
export const TAG_H = 37;
export const tagWidth = (name: string, amount: string): number => Math.max(measure(name, TYPE.small), measure(amount, TYPE.body, true)) + 16;
export function tag(x: number, y: number, name: string, amount: string, color: string, to: Array<[number, number]>): string {
  const w = tagWidth(name, amount), x0 = x - w / 2, k = 6;
  return [
    el("path", { d: to.map(([a, b], i) => `${i ? "L" : "M"}${a},${b}`).join(""), fill: "none", stroke: C.ink2, "stroke-width": 1 }),
    el("path", { d: `M${x0 + k},${y}H${x0 + w - k}L${x0 + w},${y + k}V${y + TAG_H}H${x0}V${y + k}Z`, fill: C.paper, stroke: color, "stroke-width": 1.4 }),
    text(x, y + 15, name, { "font-size": TYPE.small, "text-anchor": "middle", class: "fig-t" }),
    text(x, y + 30, amount, { "font-size": TYPE.body, "text-anchor": "middle", class: "fig-t-strong" }),
  ].join("");
}

// A speech bubble `w` wide whose tail points down to (tx, ty); its lower edge is at `bottom`.
export function bubble(x: number, bottom: number, w: number, s: string, tx: number, ty: number, color: string = C.ink3, tint?: string): string {
  const p = para(0, 0, s, w - 20), h = p.lines * 16 + 14, y = bottom - h, t = Math.min(x + w - 18, Math.max(x + 18, tx)), d = `M${x + 8},${y}H${x + w - 8}q8,0 8,8V${bottom - 8}q0,8 -8,8H${t + 7}L${tx},${ty}L${t - 7},${bottom}H${x + 8}q-8,0 -8,-8V${y + 8}q0,-8 8,-8Z`;
  return el("path", { d, fill: C.paper, stroke: color, "stroke-width": 1.2 }) + (tint ? el("path", { d, fill: tint, "fill-opacity": 0.16 }) : "") + para(x + 10, y + 19, s, w - 20).svg;
}
