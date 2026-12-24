// Amounts as the figures print them.
import type { Lang } from "bookkit/figures/types.ts";
export const euro = (v: number) => `${v < 0 ? "−" : ""}${Math.round(Math.abs(v)).toString().replace(/\B(?=(\d{3})+$)/g, ",")}`;
export const thousands = (v: number) => `${v < 0 ? "−" : ""}${Math.round(Math.abs(v) / 1000)}`;
export const one = (v: number) => String(Math.round(v * 10) / 10);
export const pct1 = (v: number) => `${Math.round(v * 1000) / 10}%`;
export const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_m, k) => String(v[k]));
export type Words<T> = Record<Lang, T>;
