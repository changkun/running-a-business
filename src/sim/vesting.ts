// Practice 22: three partners whose shares become their own over 48 months, with a
// threshold after the first twelve. What has been paid or done already is theirs at once.
export interface Holder { id: "a" | "b" | "c"; full: number; atOnce: number }
export const HOLDERS: Holder[] = [
  { id: "a", full: 5_400, atOnce: 1_800 },
  { id: "b", full: 3_200, atOnce: 320 },
  { id: "c", full: 1_400, atOnce: 1_400 },
];
export const TERMS = { months: 48, threshold: 12 };
// Shares a holder keeps when leaving at the end of month t.
export const kept = (h: Holder, t: number, terms = TERMS) =>
  t < terms.threshold ? h.atOnce : h.atOnce + Math.floor(((h.full - h.atOnce) * Math.min(Math.floor(t), terms.months)) / terms.months);
