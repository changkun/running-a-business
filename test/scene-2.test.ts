import { test } from "node:test";
import assert from "node:assert/strict";
import { DUES, SHEET, current, daysIn, firstYear, monthTotal, ownDate, quick, saleSplit, weekday, yearly } from "../src/sim/scene-2.ts";

test("Practice 14: what a sale leaves the investors and the existing shareholders", () => {
  const at = [200_000, 300_000, 600_000, 900_000].map((p) => { const s = saleSplit(p); return [s.investors, s.owners].map(Math.round); });
  assert.deepEqual(at, [[200_000, 0], [250_000, 50_000], [250_000, 350_000], [300_000, 600_000]]);
  assert.equal(saleSplit(700_000).byShare, false);
  assert.equal(saleSplit(750_000).byShare, true);
});
test("Practice 15: the first quarter of 2027", () => {
  assert.deepEqual([1, 2, 3].map(monthTotal), [6125, 7563, 7754]);
  assert.equal([1, 2, 3].map(monthTotal).reduce((a, b) => a + b), 21_442);
  assert.deepEqual([1, 2, 3].map(daysIn), [31, 28, 31]);
  assert.equal(weekday(1, 10), 6); // January 10 is a Sunday, so the 11th is the date
  assert.ok(DUES.every((q) => weekday(q.m, q.d) < 5));
  assert.deepEqual(DUES.map((q) => ownDate(q.m, q.d).d), [4, 20, 3, 8, 17, 3, 18]);
});
test("Practice 16: the cost of the marketing manager", () => {
  assert.deepEqual([firstYear(), yearly()], [71_066, 63_566]);
});
test("Practice 20: the ratios of the wholesaler", () => {
  assert.deepEqual([current(0), current(1), quick(0), quick(1)].map((v) => Math.round(v * 10) / 10), [2.2, 1.5, 1.1, 0.6]);
  assert.equal(Math.round((100 * (SHEET.stock[1] - SHEET.stock[0])) / SHEET.stock[0]), 53);
  assert.equal(Math.round((100 * (SHEET.payables[1] - SHEET.payables[0])) / SHEET.payables[0]), 86);
});
