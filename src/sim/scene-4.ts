// The arithmetic behind the scenes of seven chapters. Inputs are the chapters' own numbers.
import { funnel, HOURS, ROUND } from "./funnel.ts";

// Case 5, fiscal 2023, $ million: what becomes of 100 dollars of goods.
export const COSTCO = { sales: 237_710, goods: 212_586, running: 21_590, fees: 4_580 };
export function per100(c = COSTCO) {
  const of = (v: number) => (v / c.sales) * 100, goods = of(c.goods), running = of(c.running), left = 100 - goods - running, fee = of(c.fees);
  return { goods, running, left, fee, profit: left + fee };
}

// Case 6, the day of the filing, $ million: available cash, and that of the two project companies.
export const NORTHVOLT = { available: 30, germany: 375, canada: 240 }, BUNDLE = 15;
export const bundles = (v: number) => v / BUNDLE;

// Transfer 9: the monthly prices after conversion, euros, as the chapter's table prints them.
export const SEA = [{ id: "de", price: 100 }, { id: "sg", price: 75.4 }, { id: "my", price: 39.4 }, { id: "id", price: 35.8, withheld: 0.2 }, { id: "vn", price: 34.9 }] as const;
export function monthLeft(c: { price: number; withheld?: number }, variable: number) {
  const tax = c.price * (c.withheld ?? 0);
  return { tax, received: c.price - tax, left: c.price - tax - variable };
}

// Case 2: the hours of the round shared out among the customers who paid, and how many of one
// customer's hours went to that firm itself.
export function hoursPerCustomer() {
  const { contacts, rates } = ROUND, q = funnel(contacts, rates), won = q.stages[4];
  const contact = contacts / won, interviews = q.stages[1] / won, quotes = q.stages[3] / won;
  const total = contact * HOURS.contact + interviews * HOURS.interview + quotes * HOURS.quote, own = HOURS.contact + HOURS.interview + HOURS.quote;
  return { contact, interviews, quotes, total, own, others: total - own };
}

// Case 8: monthly recurring revenue in the months the chapter names, US dollars.
export const PLAUSIBLE: Record<string, number> = { "2019-5": 64, "2019-9": 178, "2020-2": 403, "2020-5": 1055, "2020-9": 5035, "2021-1": 11_303, "2021-10": 42_624, "2022-6": 83_637 };
export const monthsBetween = (a: string, b: string) => { const [p, q] = [a, b].map((s) => s.split("-").map(Number)); return (q[0] - p[0]) * 12 + q[1] - p[1]; };

// Case 3: the 60 firms in Sweden by what became of them, and the 5 interviews in Germany.
export const SWEDEN = { contacted: 60, interviewed: 15, problem: 5, trials: 2, needed: 3 }, GERMANY = { interviewed: 5, problem: 4, needed: 4 };

// Case 4: the lines of the income statement between the operating loss and the net loss, first
// 9 months of 2026, $ million.
export const STATEMENT = { revenue: 33_242, operating: -1_260, interest: 2_359, fairValue: -94_324, other: -10_397, tax: -417, net: -104_039 };
