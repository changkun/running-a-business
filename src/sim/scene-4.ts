// The arithmetic behind the scenes of seven chapters. Inputs are the chapters' own numbers.

// Case 5, fiscal 2023, $ million: what becomes of 100 dollars of goods.
export const COSTCO = { sales: 237_710, goods: 212_586, running: 21_590, fees: 4_580 };
export function per100(c = COSTCO) {
  const of = (v: number) => (v / c.sales) * 100, goods = of(c.goods), running = of(c.running), left = 100 - goods - running, fee = of(c.fees);
  return { goods, running, left, fee, profit: left + fee };
}

// Case 6, the day of the filing, $ million: available cash, and that of the two project companies.
export const NORTHVOLT = { available: 30, germany: 375, canada: 240 }, BUNDLE = 15;
export const bundles = (v: number) => v / BUNDLE;
