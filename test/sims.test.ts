// The numbers the chapters quote about the running example, held against the arithmetic.
import { test } from "node:test";
import assert from "node:assert/strict";
import { COMPANY, PLANS, acquisitionCost, breakEven, breakEvenWithChurn, criticalChurn, lifetimeValue, margin, payback, run, summary } from "../src/sim/company.ts";
import { interval } from "../src/sim/stats.ts";
import { funnel, ROUND } from "../src/sim/funnel.ts";
import { growthCash, thirteenWeeks } from "../src/sim/cash.ts";

const near = (a: number, b: number, tol: number) => assert.ok(Math.abs(a - b) <= tol, `${a} is not within ${tol} of ${b}`);

test("Case 1: one customer", () => {
  assert.equal(margin(), 70);
  assert.equal(acquisitionCost(), 560);
  near(lifetimeValue(70, 0.05), 1400, 1e-9);
  assert.equal(criticalChurn(70, 560), 0.125);
  near(payback(70, 560, 0.05), 9.96, 0.01);
  assert.equal(payback(70, 560, 0.125), Infinity);
});
test("Case 1: break-even", () => {
  assert.equal(breakEven(20_000, 70), 286);
  assert.equal(breakEvenWithChurn(20_000, 70, 560, 0.05), 477);
});
test("Case 1: twelve months of four plans", () => {
  const want: Record<string, [number, number, number | undefined, number, number, number]> = {
    stop: [54, -16_200, undefined, Infinity, -20_000, 9], acquire: [238, -14_500, undefined, Infinity, -3_200, 7],
    price: [233, -10_200, 35, 148_000, 4_800, 7], hire: [324, -15_500, 24, 205_000, 18_400, 6],
  };
  for (const plan of PLANS) {
    const s = summary(plan), w = want[plan.id];
    assert.equal(Math.round(s.customers), w[0]);
    near(s.profit, w[1], 60);
    assert.equal(s.firstProfit, w[2]);
    if (Number.isFinite(w[3])) near(s.gap, w[3], 500); else assert.equal(s.gap, Infinity);
    near(s.steady, w[4], 1);
    assert.equal(s.cashOut, w[5]);
  }
});
test("Case 1, question 3: churn at 4% against a customer for 450", () => {
  const base = run(PLANS[1], 60), churn = run(PLANS[1], 60, { ...COMPANY, churn: 0.04 }), cost = run(PLANS[1], 60, { ...COMPANY, acquisition: 450 * 30 });
  near(cost[0].profit - base[0].profit, 2_200, 1e-6);
  near(churn[0].profit - base[0].profit, 70, 1e-6);
  near(churn[11].profit - base[11].profit, 1_190, 5);
  assert.equal(churn.findIndex((m, i) => m.cash > cost[i].cash) + 1, 41);
});
test("exact intervals", () => {
  const [a, b] = interval(5, 100); near(a, 0.016, 0.0006); near(b, 0.113, 0.0006);
  const [c, d] = interval(4, 10); near(c, 0.12, 0.002); near(d, 0.74, 0.003);
  const [e, f] = interval(1, 8); near(e, 0.003, 0.0005); near(f, 0.53, 0.005);
});
test("Case 2: a round of sales and which step to improve first", () => {
  const base = funnel(ROUND.contacts, ROUND.rates);
  assert.deepEqual(base.stages.map((v) => Math.round(v * 1000) / 1000), [120, 24, 10, 8, 4]);
  near(base.hours, 68, 1e-9); near(base.perCustomer, 17, 1e-9);
  const calls = funnel(120, { ...ROUND.rates, interview: 0.4 }), list = funnel(120, { ...ROUND.rates, qualified: 0.6 });
  near(calls.stages[4], 8, 1e-9); near(calls.hours, 116, 1e-9); near(calls.perCustomer, 14.5, 1e-9);
  near(list.hours, 78.6, 0.05); near(list.perCustomer, 13.6, 0.05);
});
test("Practice 11: thirteen weeks", () => {
  const ends = (o: object) => thirteenWeeks(o).map((w) => Math.round(w.cash));
  assert.deepEqual(ends({}), [132200, 129900, 127600, 106850, 110475, 108175, 105875, 84698, 90136, 88296, 86456, 84616, 63493]);
  assert.deepEqual(ends({ churn: interval(5, 100)[1], arrive: 0.5, late: 0.2 }), [129497, 126897, 124297, 103736, 104966, 102416, 99866, 79389, 81036, 79006, 76976, 74946, 56740]);
  assert.deepEqual(ends({ perMonth: 0 }), [134500, 134500, 134500, 116650, 120675, 120675, 120675, 102968, 106541, 106541, 106541, 106541, 88969]);
});
test("Principle 6: growth and terms", () => {
  const at = (g: number, lag: number) => growthCash(g, lag).map(Math.round);
  assert.deepEqual([at(0, 2)[6], at(0, 2)[12]], [69_000, 78_000]);
  assert.deepEqual([at(0.02, 2)[6], at(0.02, 2)[12]], [62_744, 65_172]);
  assert.deepEqual([at(0.05, 2)[6], at(0.05, 2)[12]], [52_222, 39_884]);
  assert.deepEqual([at(0.1, 2)[6], at(0.1, 2)[12]], [31_269, -24_462]);
  assert.equal(at(0.1, 2).findIndex((v) => v < 0), 10);
  assert.equal(at(0.1, -1)[12], 165_852);
});
