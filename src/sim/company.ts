// The book's running example, computed: a subscription software company with 100 customers.
// Every number the chapters quote about it comes from here (test/sims.test.ts holds them).

export const COMPANY = {
  customers: 100,
  cash: 130_000,
  price: 100,
  variable: 30, // per customer and month
  fixed: 20_000, // per month
  acquisition: 16_800, // last quarter
  newCustomers: 30, // last quarter
  churn: 0.05, // per month
};

export const margin = (price = COMPANY.price, variable = COMPANY.variable) => price - variable;
export const acquisitionCost = (spend = COMPANY.acquisition, n = COMPANY.newCustomers) => spend / n;
export const lifetimeValue = (m: number, churn: number) => m / churn;
export const criticalChurn = (m: number, k: number) => m / k;
// Months until the gross margin of a group of new customers has paid for finding them,
// with the customers who leave taken into account; Infinity at or above the critical churn.
export const payback = (m: number, k: number, churn: number) =>
  churn === 0 ? k / m : 1 - (churn * k) / m <= 0 ? Infinity : Math.log(1 - (churn * k) / m) / Math.log(1 - churn);
export const breakEven = (fixed: number, m: number) => Math.ceil(fixed / m - 1e-9);
// Customers needed when each customer also carries the cost of replacing those who leave.
export const breakEvenWithChurn = (fixed: number, m: number, k: number, churn: number) =>
  m - churn * k <= 0 ? Infinity : Math.ceil(fixed / (m - churn * k) - 1e-9);

export interface Plan {
  id: string;
  acquire: (month: number) => number; // new customers in a month
  price: (month: number) => number;
  extraChurn?: (month: number) => number;
  extraFixed?: (month: number) => number;
}

const hired = (t: number) => (t >= 6 ? 35 : 20);
const raised = (t: number) => (t >= 4 ? 120 : 100);
const onRaise = (t: number) => (t === 4 ? 0.05 : 0);

export const PLANS: Plan[] = [
  { id: "stop", acquire: () => 0, price: () => 100 },
  { id: "acquire", acquire: () => 20, price: () => 100 },
  { id: "price", acquire: () => 20, price: raised, extraChurn: onRaise },
  { id: "hire", acquire: hired, price: raised, extraChurn: onRaise, extraFixed: (t) => (t >= 4 ? 5_000 : 0) },
];

// The fifth way: raise the price and spend less on everything that is fixed, from month 4.
// `once` is the extra loss of customers in the month of the raise, `lasting` in every month after it.
export const cutPlan = (less = 5_000, once = 0.05, lasting = 0): Plan => ({
  id: "cut", acquire: () => 20, price: raised, extraFixed: (t) => (t >= 4 ? -less : 0),
  extraChurn: (t) => (t === 4 ? once : 0) + (t >= 4 ? lasting : 0),
});
// The churn, and the cost of a new customer, at which the steady profit of a plan is zero.
export const limits = (won: number, m: number, fixed: number, k = acquisitionCost(), churn = COMPANY.churn) =>
  ({ churn: (won * m) / (fixed + won * k), cost: ((won / churn) * m - fixed) / won });

export interface Month { month: number; customers: number; revenue: number; profit: number; cash: number }

// Month by month: customers leave first, new ones join and pay in the same month, and all
// money moves in the month it is earned or owed.
export function run(plan: Plan, months: number, c = COMPANY): Month[] {
  const k = acquisitionCost(c.acquisition, c.newCustomers);
  const out: Month[] = [];
  let customers = c.customers;
  let cash = c.cash;
  for (let month = 1; month <= months; month++) {
    customers = customers * (1 - c.churn - (plan.extraChurn?.(month) ?? 0)) + plan.acquire(month);
    const revenue = customers * plan.price(month);
    const profit = revenue - customers * c.variable - plan.acquire(month) * k - c.fixed - (plan.extraFixed?.(month) ?? 0);
    cash += profit;
    out.push({ month, customers, revenue, profit, cash });
  }
  return out;
}

export function summary(plan: Plan, c = COMPANY) {
  const all = run(plan, 600, c);
  const year = all[11];
  const first = all.find((m) => m.profit > 0)?.month;
  const low = Math.min(...all.map((m) => m.cash));
  return {
    customers: year.customers,
    profit: year.profit,
    firstProfit: first,
    gap: first === undefined ? Infinity : Math.max(0, -low),
    steady: all[599].profit,
    cashOut: all.find((m) => m.cash < 0)?.month,
  };
}
