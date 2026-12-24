// The scenes of seven chapters: the numbers they draw, held against the chapters, and a
// render of each in both languages at a phone's and a desktop's width.
import { test } from "node:test";
import assert from "node:assert/strict";
import { bundles, NORTHVOLT, per100 } from "../src/sim/scene-4.ts";
import cart from "../src/figures/costco-cart.ts";
import boxes from "../src/figures/northvolt-boxes.ts";

const near = (a: number, b: number, tol: number) => assert.ok(Math.abs(a - b) <= tol, `${a} is not within ${tol} of ${b}`);
const r1 = (v: number) => Math.round(v * 10) / 10;

test("Case 5: the receipt adds up as printed", () => {
  const q = per100(), [goods, running, left, fee, profit] = [q.goods, q.running, q.left, q.fee, q.profit].map(r1);
  assert.deepEqual([goods, running, left, fee, profit], [89.4, 9.1, 1.5, 1.9, 3.4]);
  near(goods + running + left, 100, 1e-9); near(left + fee, profit, 1e-9); near(q.profit, 3.41, 0.005);
});
test("Case 6: whole bundles, and about 20 times as much in the locked boxes", () => {
  assert.deepEqual([NORTHVOLT.available, NORTHVOLT.germany, NORTHVOLT.canada].map(bundles), [2, 25, 16]);
  near((NORTHVOLT.germany + NORTHVOLT.canada) / NORTHVOLT.available, 20, 0.6);
});
const figures = [cart, boxes];
for (const f of figures) for (const lang of ["zh", "en"] as const) for (const w of [332, 690]) test(`${f.name} in ${lang} at ${w}`, () => {
  const p = Object.fromEntries(Object.entries(f.params as Record<string, { default: unknown }>).map(([k, v]) => [k, v.default]));
  const out = f.render({ p: p as never, t: 0, w, uid: "t", lang }, lang);
  assert.ok(!/NaN|undefined|\{\w+\}/.test(out)); if (lang === "en") assert.ok(!/[一-鿿]/.test(out));
});
