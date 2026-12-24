// The arithmetic behind the drawn scenes of principle 2 and practices 3, 6 and 9.

// Principle 2: a company with 500 customers at a monthly price, and what a customer's cost of
// changing over lets the first company charge on top of its neighbors.
export const NORMAL = 30_000;
export const yearlyProfit = (price: number) => 500 * (price - 30) * 12 - 240_000;
export const SWITCH_COST = 600, STAY = 24;
export const extraPrice = SWITCH_COST / STAY;

// Practice 3: the four-week test. What one qualified lead cost in each channel.
export const TALK = { reached: 40, leads: 12, qualified: 9, spent: 1200 }, ADS = { reached: 240, leads: 14, qualified: 3, spent: 1150 };
export const perQualified = (c: { spent: number; qualified: number }) => Math.round(c.spent / c.qualified);

// Practice 6: development hours on the wall of three months.
export const WALL = 300, CHOSEN = [100, 40, 24, 16], RESERVE = [60, 60], SERVER = 150, STOPPED = [SERVER, 80, 12];
export const sum = (v: readonly number[]) => v.reduce((a, b) => a + b, 0);
export const weeksLater = (hours: number) => (hours / WALL) * 13;

// Practice 9: a contract that ends on a day and has to be cancelled `notice` days before.
const DAY = 86_400_000;
export interface Day { y: number; m: number; d: number; wd: number } // m from 1, wd 0 = Sunday
export const day = (t: number): Day => { const q = new Date(t); return { y: q.getUTCFullYear(), m: q.getUTCMonth() + 1, d: q.getUTCDate(), wd: q.getUTCDay() }; };
export const END = Date.UTC(2027, 11, 31);
export const lastDay = (notice: number) => END - notice * DAY;
export const reminder = (notice: number) => lastDay(notice) - 30 * DAY;
export const month = (y: number, m: number) => ({ first: new Date(Date.UTC(y, m - 1, 1)).getUTCDay(), days: new Date(Date.UTC(y, m, 0)).getUTCDate() });
