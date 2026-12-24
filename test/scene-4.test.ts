// The scenes of seven chapters: the numbers they draw, held against the chapters, and a
// render of each in both languages at a phone's and a desktop's width.
import { test } from "node:test";
import assert from "node:assert/strict";
import { bundles, GERMANY, hoursPerCustomer, monthLeft, monthsBetween, NORTHVOLT, per100, PLAUSIBLE, SEA, STATEMENT, SWEDEN } from "../src/sim/scene-4.ts";
import shelf from "../src/figures/shelf-five-countries.ts";
import planner from "../src/figures/owner-planner.ts";
import folders from "../src/figures/two-folders.ts";
import prospectus from "../src/figures/prospectus-page.ts";
import cart from "../src/figures/costco-cart.ts";
import boxes from "../src/figures/northvolt-boxes.ts";
import revenue from "../src/figures/plausible-planner.ts";

const near = (a: number, b: number, tol: number) => assert.ok(Math.abs(a - b) <= tol, `${a} is not within ${tol} of ${b}`);
const r1 = (v: number) => Math.round(v * 10) / 10;

test("Transfer 9: what is left of the price in five countries", () => {
  assert.deepEqual(SEA.map((c) => r1(monthLeft({ price: c.price }, 30).left)), [70, 45.4, 9.4, 5.8, 4.9]);
  near(monthLeft(SEA[3], 30).tax, 7.2, 0.05); near(monthLeft(SEA[3], 30).left, -1.4, 0.05);
  near(monthLeft(SEA[4], 10).left, 24.9, 1e-9); near(monthLeft(SEA[3], 10).left, 18.6, 0.05);
});
test("Case 2: the 17 hours of one paying customer", () => {
  const q = hoursPerCustomer();
  for (const [a, b] of [[q.contact, 30], [q.interviews, 6], [q.quotes, 2], [q.total, 17], [q.own, 4 + 1 / 6], [q.others, 12 + 5 / 6]]) near(a, b, 1e-9);
});
test("Case 3: the two trials against their standards", () => {
  assert.ok(SWEDEN.trials < SWEDEN.needed && GERMANY.problem >= GERMANY.needed);
  assert.deepEqual([SWEDEN.contacted - SWEDEN.interviewed, SWEDEN.interviewed - SWEDEN.problem], [45, 10]);
});
test("Case 4: from the operating loss to the net loss", () => {
  const s = STATEMENT;
  assert.equal(s.operating + s.interest + s.fairValue + s.other + s.tax, s.net);
  near(s.fairValue / s.net, 0.91, 0.005); near(-s.operating / s.revenue, 0.038, 0.0005);
});
test("Case 5: the receipt adds up as printed", () => {
  const q = per100(), [goods, running, left, fee, profit] = [q.goods, q.running, q.left, q.fee, q.profit].map(r1);
  assert.deepEqual([goods, running, left, fee, profit], [89.4, 9.1, 1.5, 1.9, 3.4]);
  near(goods + running + left, 100, 1e-9); near(left + fee, profit, 1e-9); near(q.profit, 3.41, 0.005);
});
test("Case 6: whole bundles, and about 20 times as much in the locked boxes", () => {
  assert.deepEqual([NORTHVOLT.available, NORTHVOLT.germany, NORTHVOLT.canada].map(bundles), [2, 25, 16]);
  near((NORTHVOLT.germany + NORTHVOLT.canada) / NORTHVOLT.available, 20, 0.6);
});
test("Case 8: nine months, 37 months, and 26 from the article", () => {
  assert.deepEqual([monthsBetween("2019-5", "2020-2"), monthsBetween("2019-5", "2022-6"), monthsBetween("2020-4", "2022-6")], [9, 37, 26]);
  assert.equal(Object.keys(PLAUSIBLE).length, 8);
});
const figures = [shelf, planner, folders, prospectus, cart, boxes, revenue];
for (const f of figures) for (const lang of ["zh", "en"] as const) for (const w of [332, 690]) test(`${f.name} in ${lang} at ${w}`, () => {
  const p = Object.fromEntries(Object.entries(f.params as Record<string, { default: unknown }>).map(([k, v]) => [k, v.default]));
  const out = f.render({ p: p as never, t: 0, w, uid: "t", lang }, lang);
  assert.ok(!/NaN|undefined|\{\w+\}/.test(out)); if (lang === "en") assert.ok(!/[一-鿿]/.test(out));
});
