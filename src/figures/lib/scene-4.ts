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

// An envelope, its upper left corner at (x, y).
export const envelope = (x: number, y: number, w: number, h: number, stroke: string, fill: string = C.paper, op = 1): string =>
  rect(x, y, w, h, { rx: 1.2, fill, "fill-opacity": op, stroke, "stroke-width": 0.9 }) + el("path", { d: `M${x},${y + 0.6}L${x + w / 2},${y + h * 0.58}L${x + w},${y + 0.6}`, fill: "none", stroke, "stroke-width": 0.9 });

// A sheet with a turned corner and a few lines of writing.
export function page(x: number, y: number, w: number, h: number, color: string): string {
  const f = w * 0.3;
  return el("path", { d: `M${x},${y}H${x + w - f}L${x + w},${y + f}V${y + h}H${x}Z`, fill: C.paper, stroke: color, "stroke-width": 1.2 }) + el("path", { d: `M${x + w - f},${y}V${y + f}H${x + w}`, fill: "none", stroke: color, "stroke-width": 1 }) +
    [0.45, 0.62, 0.79].map((k) => el("line", { x1: x + w * 0.2, x2: x + w * 0.8, y1: y + h * k, y2: y + h * k, stroke: color, "stroke-width": 1 })).join("");
}

// Coins lying on each other from `from` to `to` euros above the counter at y, one coin for
// `unit` euros and `t` px thick. A coin that is cut by either end is drawn thinner.
export function coins(cx: number, y: number, w: number, t: number, unit: number, from: number, to: number, a: Record<string, string | number>): string {
  const out: string[] = [];
  // A pile laid by hand: each coin lies a little to one side.
  for (let at = from; at < to - 1e-9;) {
    const next = Math.min(to, (Math.floor(at / unit + 1e-9) + 1) * unit), h = ((next - at) / unit) * t;
    out.push(rect(cx - w / 2 + [0.9, -0.7, 0.3, -1.1, 1.2][Math.floor(at / unit + 1e-9) % 5], y - (next / unit) * t, w, Math.max(0.8, h - 1), { rx: Math.min(2.4, h / 2), ...a }));
    at = next;
  }
  return out.join("");
}
