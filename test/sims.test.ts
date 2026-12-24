// The numbers the chapters quote about the running example, held against the arithmetic.
import { test } from "node:test";
import assert from "node:assert/strict";
import { COMPANY, PLANS, acquisitionCost, breakEven, breakEvenWithChurn, criticalChurn, cutPlan, lifetimeValue, limits, margin, payback, run, summary } from "../src/sim/company.ts";
import { interval } from "../src/sim/stats.ts";
import { KINDS, groupChurn, measuredChurn, monthly, paybackMixed, soFar, steady, steps, valueChanging, valueMixed } from "../src/sim/value.ts";
import { funnel, ROUND } from "../src/sim/funnel.ts";
import { SIX } from "../src/sim/ledger.ts";
import { HOLDERS, kept } from "../src/sim/vesting.ts";
import { ACTUAL, BUDGET, byCause, byLine, profit } from "../src/sim/budget.ts";
import { growthCash, thirteenWeeks } from "../src/sim/cash.ts";

const near = (a: number, b: number, tol: number) => assert.ok(Math.abs(a - b) <= tol, `${a} is not within ${tol} of ${b}`);

test("Groundwork: six transactions", () => {
  assert.deepEqual(SIX.map((b) => [b.cash, b.gear, b.cash + b.gear, b.debt, b.cash + b.gear - b.debt]), [[50_000, 0, 50_000, 0, 50_000], [70_000, 0, 70_000, 20_000, 50_000],
    [64_000, 6_000, 70_000, 20_000, 50_000], [65_200, 6_000, 71_200, 21_200, 50_000], [61_200, 6_000, 67_200, 21_200, 46_000], [61_200, 6_000, 67_200, 21_100, 46_100]]);
  near(1 - 0.95 ** 12, 0.46, 0.005); near(1.2 ** 12, 8.9, 0.05);
});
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
test("Case 1: worse assumptions, limits and the fifth plan", () => {
  const steadyAt = (c: object) => PLANS.slice(1).map((p) => summary(p, { ...COMPANY, ...c }));
  const dear = steadyAt({ acquisition: 840 * 30 }), leaving = steadyAt({ churn: 0.07 });
  [-8_800, -800, 8_600].forEach((v, i) => near(dear[i].steady, v, 1)); [-11_200, -5_500, 400].forEach((v, i) => near(leaving[i].steady, v, 20));
  near(dear[2].gap, 477_000, 500); near(leaving[2].gap, 373_000, 500);
  const at = [limits(20, 70, 20_000), limits(20, 90, 20_000), limits(35, 90, 25_000), limits(20, 90, 15_000)];
  [0.045, 0.058, 0.071, 0.069].forEach((v, i) => near(at[i].churn, v, 0.0005)); [400, 800, 1_086, 1_050].forEach((v, i) => near(at[i].cost, v, 0.5));
  const cash = (p: Parameters<typeof run>[0]) => { const r = run(p, 36); return [3, 5, 7, 12, 20, 24, 36].map((t) => Math.round(r[t - 1].cash)); };
  assert.deepEqual(cash(PLANS[2]), [63493, 28956, -1277, -60688, -118315, -134225, -147486]);
  assert.deepEqual(cash(PLANS[3]), [63493, 18956, -34095, -130241, -199647, -205242, -144282]);
  assert.deepEqual(cash(cutPlan()), [63493, 38956, 18723, -15688, -33315, -29225, 17514]);
  const five = summary(cutPlan()), once = summary(cutPlan(5_000, 0.1)), lasting = summary(cutPlan(5_000, 0, 0.01));
  assert.deepEqual([five.firstProfit, once.firstProfit, lasting.firstProfit], [21, 21, 28]);
  near(five.gap, 33_000, 500); near(once.gap, 41_000, 500); near(lasting.gap, 53_000, 500);
  near(five.steady, 9_800, 1); near(lasting.steady, 3_800, 1);
  near(summary(cutPlan(7_000)).gap, 3_400, 50); assert.ok(summary(cutPlan(7_250)).gap > 0); assert.equal(summary(cutPlan(7_300)).gap, 0); assert.equal(summary(cutPlan(7_300)).firstProfit, 17);
  const costing = (k: number) => summary(cutPlan(), { ...COMPANY, acquisition: k * COMPANY.newCustomers });
  near(costing(650).gap, 72_000, 500); near(costing(840).gap, 184_000, 500); assert.equal(costing(840).firstProfit, 37);
});
test("Practice 10: the worked example and the exercises", () => {
  near(1400 / 760, 1.8, 0.05); near(payback(70, 760, 0.05), 15.3, 0.05);
  const at = (k: number, n: number) => interval(k, n).map((v) => Math.round(v * 1000) / 10);
  assert.deepEqual([at(15, 300), at(50, 1000), at(1, 40)], [[2.8, 8.1], [3.7, 6.5], [0.1, 13.2]]);
  near(70 / interval(5, 100)[1], 620, 1); near(60 / interval(1, 40)[1], 456, 1);
  [payback(80, 560, 0.05), payback(70, 504, 0.05), payback(70, 560, 0.045), payback(50, 1000, 0.04), payback(50, 500, 0.04)].forEach((v, i) => near(v, [8.4, 8.7, 9.7, 39.4, 12.5][i], 0.05));
});
test("Principle 3: one average, two kinds of customers", () => {
  assert.deepEqual([1, 2, 3, 12, 24, 36, 60].map((n) => Math.round(soFar(70, 0.05, n))), [70, 137, 200, 643, 991, 1179, 1336]);
  assert.deepEqual([lifetimeValue(70, KINDS.quick), lifetimeValue(70, KINDS.slow), valueMixed(70, KINDS)].map(Math.round), [467, 2800, 1400]);
  near(groupChurn(KINDS, 1), 0.1, 1e-9); near(groupChurn(KINDS, 13), 0.053, 0.0005);
  assert.equal(paybackMixed(70, KINDS, 560), 13);
  near(measuredChurn(KINDS, 20, 1), 0.1, 1e-9); near(measuredChurn(KINDS, 20, 12), 0.081, 0.0005);
  near(measuredChurn(KINDS, 0, 0, steady(KINDS, 20)), 0.05, 1e-9); near(measuredChurn(KINDS, 0, 12, steady(KINDS, 20)), 0.031, 0.0005);
});
test("Principle 3: the last customers and a changing margin", () => {
  assert.deepEqual(steps().map((s) => [s.spend, s.customers, Math.round(s.spend / s.customers), Math.round(s.last), s.customers * 1400 - s.spend]),
    [[5_600, 10, 560, 560, 8_400], [11_200, 16, 700, 933, 11_200], [16_800, 20, 840, 1_400, 11_200], [22_400, 23, 974, 1_867, 9_800]]);
  near(payback(70, 5600 / 6, 0.05), 21.4, 0.05); near(payback(70, 700, 0.05), 13.5, 0.05);
  const r = monthly(0.1); near(r, 0.008, 0.0001);
  assert.deepEqual([[0.05, 0, 0], [0.05, 0.01, 0], [0.05, -0.01, 0], [0.05, 0, r], [0.01, 0, 0], [0.01, 0, r]].map(([c, g, d]) => Math.round(valueChanging(70, c, g, d))), [1400, 1728, 1176, 1217, 7000, 3926]);
  assert.equal(valueChanging(70, 0.05, 0.053, 0), Infinity);
});
test("Practice 22: shares kept by the month of leaving", () => {
  const at = (t: number) => HOLDERS.map((h) => kept(h, t));
  assert.deepEqual([6, 11, 12, 24, 30, 36, 48, 60].map(at), [[1800, 320, 1400], [1800, 320, 1400], [2700, 1040, 1400], [3600, 1760, 1400], [4050, 2120, 1400], [4500, 2480, 1400], [5400, 3200, 1400], [5400, 3200, 1400]]);
});
test("Practice 13: the difference by line and by cause", () => {
  assert.deepEqual([profit(BUDGET), profit(ACTUAL)], [-23150, -25544]);
  assert.deepEqual(byLine(), [-748, -246, -800, -600]);
  assert.deepEqual(byCause(), [-210, -448, -336, 2240, -3040, -600]);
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
