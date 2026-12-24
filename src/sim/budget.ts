// Practice 13: the first month against its budget, and the difference in profit by cause.
export interface Month { won: number; customers: number; price: number; variable: number; acquisition: number; research: number; admin: number }
export const BUDGET: Month = { won: 20, customers: 115, price: 100, variable: 30, acquisition: 11_200, research: 12_000, admin: 8_000 };
export const ACTUAL: Month = { won: 16, customers: 112, price: 96, variable: 33, acquisition: 12_000, research: 12_000, admin: 8_600 };
export const profit = (m: Month) => m.customers * (m.price - m.variable) - m.acquisition - m.research - m.admin;
// By line of the income statement: revenue, variable cost, acquisition, administration.
export const byLine = (b = BUDGET, a = ACTUAL) => [a.customers * a.price - b.customers * b.price, b.customers * b.variable - a.customers * a.variable, b.acquisition - a.acquisition, b.admin - a.admin];
// By cause: fewer customers, price, cost per customer, fewer new customers, what each of them cost, administration.
export const byCause = (b = BUDGET, a = ACTUAL) => {
  const kb = b.acquisition / b.won, ka = a.acquisition / a.won;
  return [(a.customers - b.customers) * (b.price - b.variable), (a.price - b.price) * a.customers, (b.variable - a.variable) * a.customers, (b.won - a.won) * kb, (kb - ka) * a.won, b.admin - a.admin];
};
