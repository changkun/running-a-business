// What a new customer is worth when customers differ, when each further one costs more, and
// when the monthly margin changes (Principle 3, steps 6 to 8).
import { payback } from "./company.ts";

export interface Kinds { share: number; quick: number; slow: number } // share of the quick ones, monthly churn of each kind
export const KINDS: Kinds = { share: 0.6, quick: 0.15, slow: 0.025 };

// Gross margin per customer of one kind over the first `months` payments.
export const soFar = (m: number, churn: number, months: number) => (m * (1 - (1 - churn) ** months)) / churn;
export const soFarMixed = (m: number, k: Kinds, months: number) => k.share * soFar(m, k.quick, months) + (1 - k.share) * soFar(m, k.slow, months);
export const valueMixed = (m: number, k: Kinds) => m * (k.share / k.quick + (1 - k.share) / k.slow);
// Churn of a group in the month after its n-th payment.
export const groupChurn = (k: Kinds, n: number) => {
  const a = k.share * (1 - k.quick) ** (n - 1), b = (1 - k.share) * (1 - k.slow) ** (n - 1);
  return (a * k.quick + b * k.slow) / (a + b);
};
// The payment with which a mixed group has returned `cost` on average; Infinity if it never does.
export const paybackMixed = (m: number, k: Kinds, cost: number) => {
  if (valueMixed(m, k) <= cost) return Infinity;
  let n = 1;
  while (soFarMixed(m, k, n) < cost) n++;
  return n;
};
// Churn a company measures over all its customers. `won` per month, for `months` months, from
// `start` customers of each kind; the churn is that of the month that follows.
export const measuredChurn = (k: Kinds, won: number, months: number, start: [number, number] = [0, 0]) => {
  let [a, b] = start;
  for (let i = 0; i < months; i++) { a = a * (1 - k.quick) + won * k.share; b = b * (1 - k.slow) + won * (1 - k.share); }
  return (a * k.quick + b * k.slow) / (a + b);
};
export const steady = (k: Kinds, won: number): [number, number] => [(won * k.share) / k.quick, (won * (1 - k.share)) / k.slow];

// Each further 5,600 euros a month finds fewer customers.
export const STEP = 5_600;
export const FOUND = [10, 6, 4, 3];
export const steps = () => FOUND.map((n, i) => ({
  spend: STEP * (i + 1), customers: FOUND.slice(0, i + 1).reduce((s, x) => s + x, 0), last: STEP / n,
}));

// Lifetime value when the margin of those who stay grows by g a month and money is
// discounted by r a month; Infinity when the sum has no limit.
export const valueChanging = (m: number, churn: number, g: number, r: number) => {
  const q = ((1 - churn) * (1 + g)) / (1 + r);
  return q >= 1 ? Infinity : m / (1 - q);
};
export const monthly = (yearly: number) => (1 + yearly) ** (1 / 12) - 1;
export { payback };
