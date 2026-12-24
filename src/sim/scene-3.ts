// The arithmetic behind the pictures of Principles 9 and the chapters on size and country.

// Principles 9: one technician's month under three ways of paying. Repairs and repeat
// repairs are the chapter's; the bonus follows from the rule.
export interface Pay { repairs: number; repeats: number; checked: boolean; each: number; deduct: number }
export const PAY: Record<string, Pay> = {
  fixed: { repairs: 100, repeats: 18, checked: false, each: 0, deduct: 0 },
  each: { repairs: 140, repeats: 35, checked: false, each: 10, deduct: 0 },
  both: { repairs: 100, repeats: 10, checked: true, each: 10, deduct: 40 },
};
export const bonus = (p: Pay) => Math.max(0, p.repairs * p.each - p.repeats * p.deduct);
export const month = (p: Pay) => ({ margin: p.repairs * 60, repeats: p.repeats * 100, bonus: bonus(p), left: p.repairs * 60 - p.repeats * 100 - bonus(p) });

// Mid-sized companies: what each kind of product leaves of 100 euros of sales, before and
// after the setups and orders it causes. Yearly amounts in thousand euros.
export interface Product { revenue: number; materials: number; labor: number; setups: number; orders: number }
export const PRODUCTS: Product[] = [
  { revenue: 12_000, materials: 6000, labor: 2160, setups: 200, orders: 1000 },
  { revenue: 9000, materials: 4500, labor: 1980, setups: 650, orders: 2400 },
  { revenue: 3000, materials: 600, labor: 1200, setups: 50, orders: 600 },
];
export const per100 = (p: Product) => {
  const s = 100 / p.revenue, direct = (p.materials + p.labor) * s, setups = p.setups * 2 * s, orders = p.orders * 0.39 * s;
  return { direct, setups, orders, before: 100 - direct, after: 100 - direct - setups - orders };
};

// Large companies: one acquisition, in million euros of today's value.
export const OWN = 2 / (0.1 - 0.02), ADVICE = 1.5;
export const TOGETHER = 0.35 / 1.1 ** 2 + 0.7 / 0.1 / 1.1 ** 2;
export const deal = (premium: number) => ({ price: OWN * (1 + premium), seller: OWN * premium, buyer: TOGETHER - ADVICE - OWN * premium });
export const HIGHEST = (TOGETHER - ADVICE) / OWN;

// North America: a year of n customers in one state at 100 dollars a month.
export type Rule = "amount" | "either" | "high" | "both" | "list" | "none";
export const yearIn = (n: number, monthly: boolean) => ({ sales: n * 1200, count: n * (monthly ? 12 : 1) });
export const reached = (rule: Rule, n: number, monthly: boolean): boolean => {
  if (rule === "none") return false;
  const { sales, count } = yearIn(n, monthly);
  if (rule === "high") return sales >= 500_000;
  if (rule === "both") return sales > 500_000 && count > 100;
  return sales >= 100_000 || (rule === "either" && count >= 200);
};
// Every state and the District of Columbia at its place in a grid: column, row.
export const TILES: Record<string, [number, number]> = {
  AK: [0, 0], ME: [11, 0], WI: [6, 1], VT: [10, 1], NH: [11, 1],
  WA: [1, 2], ID: [2, 2], MT: [3, 2], ND: [4, 2], MN: [5, 2], IL: [6, 2], MI: [7, 2], NY: [9, 2], MA: [10, 2],
  OR: [1, 3], NV: [2, 3], WY: [3, 3], SD: [4, 3], IA: [5, 3], IN: [6, 3], OH: [7, 3], PA: [8, 3], NJ: [9, 3], CT: [10, 3], RI: [11, 3],
  CA: [1, 4], UT: [2, 4], CO: [3, 4], NE: [4, 4], MO: [5, 4], KY: [6, 4], WV: [7, 4], VA: [8, 4], MD: [9, 4], DE: [10, 4],
  AZ: [2, 5], NM: [3, 5], KS: [4, 5], AR: [5, 5], TN: [6, 5], NC: [7, 5], SC: [8, 5], DC: [9, 5],
  OK: [4, 6], LA: [5, 6], MS: [6, 6], AL: [7, 6], GA: [8, 6], HI: [0, 7], TX: [4, 7], FL: [9, 7],
};
// The states whose rule the chapter gives; for the others it only says that most use 100,000 dollars.
// Five states have no sales tax of the state.
export const RULES: Record<string, Rule> = { GA: "either", NJ: "either", CA: "high", TX: "high", NY: "both", IL: "amount", AK: "none", DE: "none", MT: "none", NH: "none", OR: "none" };
