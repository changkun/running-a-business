// Pieces for the drawn scenes: a block of wrapped text that does not end on a stray word, a
// sheet with its shadow, a coin stack and a key of small swatches.
import { el, text, wrapText } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";
import { measure } from "./cards.ts";

// Lines of `s` in `w` px, narrowed a little when the last one would hold only a character or two.
export function lines(s: string, w: number, size: number = TYPE.body, bold = false): string[] {
  const max = bold ? w / 1.05 : w;
  let best = wrapText(s, max, size);
  const n = best.length;
  for (let k = 1; n > 1 && k <= 14 && measure(best[n - 1], size) < size * 3.2; k++) {
    const next = wrapText(s, max * (1 - 0.03 * k), size);
    if (next.length > n) break;
    best = next;
  }
  return best;
}

export interface Block { size?: number; lh?: number; cls?: string; fill?: string; anchor?: "start" | "middle" | "end"; strike?: boolean }
// A block of text whose first baseline is at y; `bottom` is where the next baseline would be.
export function block(x: number, y: number, s: string, w: number, o: Block = {}): { svg: string; bottom: number; n: number } {
  const size = o.size ?? TYPE.body, lh = o.lh ?? size + 4, ls = lines(s, w, size, o.cls === "fig-t-strong");
  const a = { "font-size": size, class: o.cls ?? (o.fill ? undefined : "fig-t"), fill: o.fill, "text-anchor": o.anchor, "text-decoration": o.strike ? "line-through" : undefined };
  return { svg: ls.map((l, i) => text(x, y + i * lh, l, a)).join(""), bottom: y + ls.length * lh, n: ls.length };
}

// A piece of paper with a soft shadow.
export const paper = (x: number, y: number, w: number, h: number, rx = 2): string =>
  el("rect", { x: x + 2, y: y + 3, width: w, height: h, rx, fill: C.ink, "fill-opacity": 0.09 }) + el("rect", { x, y, width: w, height: h, rx, fill: C.paper, stroke: C.rule, "stroke-width": 1 });

// Coins stacked upward from (x, y), the lowest `base` of them in the first color.
export function coins(x: number, y: number, w: number, n: number, base: number, low: string, high: string): string {
  const t = 4, ry = w * 0.17;
  return Array.from({ length: n }, (_v, i) => {
    const c = i < base ? low : high, yy = y - i * t - ry;
    return el("path", { d: `M${x},${yy - t}v${t}a${w / 2},${ry} 0 0 0 ${w},0v${-t}`, fill: c, stroke: C.paper, "stroke-width": 0.7 }) + el("ellipse", { cx: x + w / 2, cy: yy - t, rx: w / 2, ry, fill: c, stroke: C.paper, "stroke-width": 0.7 });
  }).join("");
}

// Swatches with their labels in a row, broken into further rows when the width runs out.
export function key(x0: number, y0: number, w: number, items: Array<{ c: string; t: string; o?: number }>): { svg: string; bottom: number } {
  let x = x0, y = y0;
  const out = items.map((q) => {
    const need = 16 + measure(q.t, TYPE.small);
    if (x > x0 && x + need > x0 + w) { x = x0; y += 17; }
    const s = el("rect", { x, y: y - 9, width: 10, height: 10, rx: 2, fill: q.c, "fill-opacity": q.o ?? 1 }) + text(x + 15, y, q.t, { "font-size": TYPE.small, class: "fig-t" });
    x += need + 16;
    return s;
  });
  return { svg: out.join(""), bottom: y + 8 };
}
