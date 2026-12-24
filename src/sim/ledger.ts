// The first six transactions of a new company (Groundwork): balances after each of them.
// Equity is what remains after the debts.
export interface Balance { cash: number; gear: number; debt: number }
const change: Balance[] = [
  { cash: 50_000, gear: 0, debt: 0 },      // shareholders put money in
  { cash: 20_000, gear: 0, debt: 20_000 }, // a loan
  { cash: -6_000, gear: 6_000, debt: 0 },  // equipment
  { cash: 1_200, gear: 0, debt: 1_200 },   // a customer pays a year in advance
  { cash: -4_000, gear: 0, debt: 0 },      // wages
  { cash: 0, gear: 0, debt: -100 },        // one month of the service is provided
];
export const SIX: Balance[] = change.reduce<Balance[]>((all, c) => {
  const last = all[all.length - 1] ?? { cash: 0, gear: 0, debt: 0 };
  return [...all, { cash: last.cash + c.cash, gear: last.gear + c.gear, debt: last.debt + c.debt }];
}, []);
