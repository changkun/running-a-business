// Pieces for the scenes of seven chapters: wrapped text at a place, a padlock, a strongbox
// with bundles of notes, a factory, an envelope, a folder, a stack of coins, a phone.
import { el, text, wrapText } from "bookkit/figures/lib/svg.ts";
import { C, TYPE } from "bookkit/figures/lib/theme.ts";

export interface ParaOpts { size?: number; lh?: number; anchor?: "start" | "middle" | "end"; cls?: string; fill?: string }
export interface Para { svg: string; h: number; n: number }
// Text wrapped to `w`, its first baseline on y; h is the height of its lines. A last line of
// one or two characters is avoided by narrowing the lines a little.
export function para(x: number, y: number, s: string, w: number, o: ParaOpts = {}): Para {
  const size = o.size ?? TYPE.small, lh = o.lh ?? size + 4;
  let ls = wrapText(s, w, size);
  for (let k = 1, n = ls.length; n > 1 && k <= 14 && ls[ls.length - 1].trim().length < 4; k++) { const next = wrapText(s, w * (1 - 0.03 * k), size); if (next.length > n) break; ls = next; }
  const a: Record<string, string | number> = { "font-size": size, "text-anchor": o.anchor ?? "start" };
  if (o.fill) a.fill = o.fill;
  if (o.cls) a.class = o.cls;
  return { svg: ls.map((l, i) => text(x, y + i * lh, l, a)).join(""), h: ls.length * lh, n: ls.length };
}

export const rect = (x: number, y: number, w: number, h: number, a: Record<string, string | number> = {}): string => el("rect", { x, y, width: w, height: h, ...a });

// A closed padlock, `s` px wide, its upper left corner at (x, y).
export const padlock = (x: number, y: number, s: number, color: string): string =>
  el("path", { d: `M${x + s * 0.22},${y + s * 0.55}v${-s * 0.18}a${s * 0.28},${s * 0.28} 0 0 1 ${s * 0.56},0v${s * 0.18}`, fill: "none", stroke: color, "stroke-width": s * 0.13 }) +
  rect(x, y + s * 0.5, s, s * 0.72, { rx: s * 0.1, fill: color }) + el("circle", { cx: x + s / 2, cy: y + s * 0.83, r: s * 0.11, fill: C.paper });

// A bundle of banknotes with its paper band.
export const bundle = (x: number, y: number, w: number, h: number, color: string): string =>
  rect(x, y, w, h, { rx: 1.5, fill: color, "fill-opacity": 0.3, stroke: color, "stroke-width": 0.9 }) + rect(x + w * 0.38, y, w * 0.24, h, { fill: color, "fill-opacity": 0.75 });

// A factory with a saw-tooth roof, standing on y.
export function factory(x: number, y: number, w: number, h: number, color: string): string {
  const n = 3, t = (w * 0.78) / n, wall = h * 0.5, x0 = x + w * 0.22;
  const roof = Array.from({ length: n }, (_v, i) => `V${y - h * 0.86}L${x0 + (i + 1) * t},${y - wall}`).join("");
  return [
    el("path", { d: `M${x + w * 0.05},${y}L${x + w * 0.08},${y - h}h${w * 0.07}L${x + w * 0.18},${y}Z`, fill: color, "fill-opacity": 0.35, stroke: color, "stroke-width": 1 }),
    el("path", { d: `M${x0},${y}${roof}V${y}Z`, fill: C.paper, stroke: color, "stroke-width": 1.2 }),
    ...Array.from({ length: n }, (_v, i) => rect(x0 + i * t + t * 0.22, y - wall * 0.68, t * 0.56, wall * 0.3, { fill: color, "fill-opacity": 0.3 })),
  ].join("");
}
