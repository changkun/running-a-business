// Two forecasts of cash: thirteen weeks of the software company of case 1, and twelve months
// of a service company whose customers pay some months after, or before, the work.
import { COMPANY } from "./company.ts";

export interface Weeks { cash?: number; churn?: number; perMonth?: number; arrive?: number; late?: number }
const MONTHS = [4, 4, 5]; // weeks of the three months
const WAGES = 15_000, REST = 5_000, COST = 560; // the fixed cost split by the week it is paid, and the cost of a new customer
// `arrive` is the share of the new customers paid for that come; `late` the share of each
// week's receipts that comes four weeks later. Customers are averages, not whole numbers.
export function thirteenWeeks(o: Weeks = {}): { in: number; out: number; cash: number }[] {
  const { churn = COMPANY.churn, perMonth = 20, arrive = 1, late = 0 } = o, out: { in: number; out: number; cash: number }[] = [], due: number[] = [];
  let cash = o.cash ?? COMPANY.cash, customers = COMPANY.customers;
  for (const weeks of MONTHS) {
    const stay = customers * (1 - churn), won = (perMonth * arrive) / weeks;
    for (let w = 0; w < weeks; w++) {
      due.push((w === 0 ? stay * COMPANY.price : 0) + won * COMPANY.price);
      const got = due[due.length - 1] * (1 - late) + (due[due.length - 5] ?? 0) * late;
      const paid = (perMonth / weeks) * COST + (w === 0 ? REST : 0) + (w === weeks - 1 ? WAGES + (stay + perMonth * arrive) * COMPANY.variable : 0);
      cash += got - paid; out.push({ in: got, out: paid, cash });
    }
    customers = stay + perMonth * arrive;
  }
  return out;
}

export const SERVICE = { cash: 60_000, revenue: 30_000, margin: 0.05 };
// Month-end cash when the revenue grows by `growth` a month and customers pay `lag` months
// after the work (a negative lag is payment in advance). Before month 0 nothing grew.
export function growthCash(growth: number, lag: number, margin = SERVICE.margin, start = SERVICE.cash, months = 12): number[] {
  const revenue = (t: number) => SERVICE.revenue * (1 + growth) ** Math.max(0, t), out = [start];
  for (let t = 1; t <= months; t++) out.push(out[t - 1] + revenue(t - lag) - (1 - margin) * revenue(t));
  return out;
}
