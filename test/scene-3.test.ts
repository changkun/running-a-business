// The numbers in the pictures of src/figures that use src/sim/scene-3.ts, held against the chapters.
import { test } from "node:test";
import assert from "node:assert/strict";
import { HIGHEST, OWN, PAY, PRODUCTS, RULES, TILES, TOGETHER, bonus, deal, month, per100, reached, yearIn } from "../src/sim/scene-3.ts";

const near = (a: number, b: number, tol: number) => assert.ok(Math.abs(a - b) <= tol, `${a} is not within ${tol} of ${b}`);

test("Principles 9: a technician's month under three ways of paying", () => {
  assert.deepEqual(month(PAY.fixed), { margin: 6000, repeats: 1800, bonus: 0, left: 4200 });
  assert.deepEqual(month(PAY.each), { margin: 8400, repeats: 3500, bonus: 1400, left: 3500 });
  assert.deepEqual(month(PAY.both), { margin: 6000, repeats: 1000, bonus: 600, left: 4400 });
  assert.equal(bonus({ ...PAY.fixed, each: 10, deduct: 40 }), 280);
  assert.equal(bonus({ ...PAY.each, deduct: 40 }), 0);
});
test("Mid-sized companies: what 100 euros of sales leave", () => {
  assert.deepEqual(PRODUCTS.map((p) => Math.round(per100(p).before)), [32, 28, 40]);
  assert.deepEqual(PRODUCTS.map((p) => Math.round(per100(p).after * 10) / 10), [25.4, 3.2, 28.9]);
  assert.deepEqual(PRODUCTS.map((p) => Math.round((per100(p).after * p.revenue) / 100)), [3050, 284, 866]);
});
test("Large companies: who gets the benefit of an acquisition", () => {
  near(OWN, 25, 1e-9); near(TOGETHER, 6.074, 0.001); near(HIGHEST, 0.18, 0.005);
  const d = deal(0.3);
  near(d.price, 32.5, 1e-9); near(d.seller, 7.5, 1e-9); near(d.buyer, -2.93, 0.005);
});
test("North America: when a state's threshold is reached", () => {
  assert.equal(Object.keys(TILES).length, 51);
  assert.equal(new Set(Object.values(TILES).map((p) => p.join())).size, 51);
  assert.ok(Object.keys(RULES).every((s) => TILES[s]));
  assert.deepEqual(yearIn(17, true), { sales: 20_400, count: 204 });
  assert.ok(reached("either", 17, true) && !reached("either", 17, false) && !reached("either", 16, true));
  assert.ok(reached("amount", 84, false) && !reached("amount", 83, false));
  assert.ok(reached("high", 417, true) && !reached("high", 416, true) && !reached("both", 120, true) && !reached("none", 120, true));
});
