// The numbers of the drawn scenes, held against the chapters that quote them.
import { test } from "node:test";
import assert from "node:assert/strict";
import { ADS, CHOSEN, RESERVE, SERVER, TALK, WALL, day, extraPrice, lastDay, month, perQualified, reminder, sum, weeksLater, yearlyProfit } from "../src/sim/scene-1.ts";

test("Principle 2: profit by price, and the cost of changing over", () => {
  assert.deepEqual([100, 90, 80, 75, 70].map(yearlyProfit), [180_000, 120_000, 60_000, 30_000, 0]);
  assert.equal(extraPrice, 25);
  assert.equal(yearlyProfit(75 + extraPrice) - yearlyProfit(75), 150_000);
});
test("Practice 3: what a qualified lead cost", () => assert.deepEqual([TALK, ADS].map(perQualified), [133, 383]));
test("Practice 6: the wall of three months", () => {
  assert.equal(sum(CHOSEN), 180);
  assert.equal(sum(CHOSEN) + sum(RESERVE), WALL);
  assert.equal(sum(CHOSEN) + SERVER, 330);
  assert.ok(weeksLater(SERVER) >= 6 && weeksLater(SERVER) < 7);
});
test("Practice 9: the last day to give notice", () => {
  const md = (t: number) => [day(t).m, day(t).d];
  assert.deepEqual([90, 60, 30].map((n) => md(lastDay(n))), [[10, 2], [11, 1], [12, 1]]);
  assert.deepEqual([90, 60, 30].map((n) => md(reminder(n))), [[9, 2], [10, 2], [11, 1]]);
  assert.equal(day(lastDay(90)).wd, 6);
  assert.deepEqual([9, 10, 11, 12].map((m) => month(2027, m).days), [30, 31, 30, 31]);
});
