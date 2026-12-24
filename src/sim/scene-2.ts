// Calculations behind the figures of practice chapters 14 to 23 that show an object or a scene.

// Practice 14: 250,000 euros for one third of the shares, with a preference of that amount.
export const INVESTED = 250_000, THIRD = 1 / 3;
export function saleSplit(price: number): { investors: number; owners: number; byShare: boolean } {
  const first = Math.min(price, INVESTED), share = price * THIRD, investors = Math.max(first, share);
  return { investors, owners: price - investors, byShare: share >= first };
}

// Practice 15: the first quarter of 2027 of the German UG. Months count from 1.
export const VAT = 2280, PAYROLL = 800, SOCIAL = 3045, TRADE = 1438, CORPORATE = 1629;
export type Tax = "monthly" | "social" | "trade" | "corporate";
export interface Due { m: number; d: number; items: Tax[]; amount: number }
export const DUES: Due[] = [
  { m: 1, d: 11, items: ["monthly"], amount: VAT + PAYROLL },
  { m: 1, d: 27, items: ["social"], amount: SOCIAL },
  { m: 2, d: 10, items: ["monthly"], amount: VAT + PAYROLL },
  { m: 2, d: 15, items: ["trade"], amount: TRADE },
  { m: 2, d: 24, items: ["social"], amount: SOCIAL },
  { m: 3, d: 10, items: ["monthly", "corporate"], amount: VAT + PAYROLL + CORPORATE },
  { m: 3, d: 25, items: ["social"], amount: SOCIAL },
];
const at = (m: number, d: number) => new Date(Date.UTC(2027, m - 1, d));
export const weekday = (m: number, d: number) => (at(m, d).getUTCDay() + 6) % 7; // 0 is Monday
export const daysIn = (m: number) => new Date(Date.UTC(2027, m, 0)).getUTCDate();
// The company's own date: five working days (Monday to Friday) before the legal one.
export function ownDate(m: number, d: number): { m: number; d: number } {
  const t = at(m, d);
  for (let left = 5; left > 0;) { t.setUTCDate(t.getUTCDate() - 1); if (t.getUTCDay() % 6) left--; }
  return { m: t.getUTCMonth() + 1, d: t.getUTCDate() };
}
export const monthTotal = (m: number) => DUES.filter((q) => q.m === m).reduce((a, q) => a + q.amount, 0);

// Practice 16: the marketing manager in the first year and in each later one.
export const POST = { salary: 49_000, charges: 10_966, software: 1200, desk: 2400, computer: 1800, ad: 1200, owner: 4500 };
export const yearly = () => POST.salary + POST.charges + POST.software + POST.desk;
export const firstYear = () => yearly() + POST.computer + POST.ad + POST.owner;

// Practice 20: the wholesaler's balance sheet, thousands of euros, last year and this year.
export const SHEET = { cash: [120, 35], receivables: [310, 420], stock: [400, 610], payables: [280, 520], loans: [100, 190] } as const;
export const quick = (y: 0 | 1) => (SHEET.cash[y] + SHEET.receivables[y]) / (SHEET.payables[y] + SHEET.loans[y]);
export const current = (y: 0 | 1) => (SHEET.cash[y] + SHEET.receivables[y] + SHEET.stock[y]) / (SHEET.payables[y] + SHEET.loans[y]);
