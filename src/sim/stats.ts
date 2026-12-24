// Exact (Clopper-Pearson) confidence interval for k successes in n trials, by bisection on
// the binomial distribution.
const logChoose = (n: number, k: number) => { let s = 0; for (let i = 1; i <= k; i++) s += Math.log((n - k + i) / i); return s; };
const pmf = (n: number, k: number, p: number) => (p === 0 ? (k === 0 ? 1 : 0) : p === 1 ? (k === n ? 1 : 0) : Math.exp(logChoose(n, k) + k * Math.log(p) + (n - k) * Math.log(1 - p)));
const cdf = (n: number, k: number, p: number) => { let s = 0; for (let i = 0; i <= k; i++) s += pmf(n, i, p); return s; };
const solve = (f: (p: number) => number) => { let a = 0, b = 1; for (let i = 0; i < 80; i++) { const m = (a + b) / 2; if (f(m) > 0) a = m; else b = m; } return (a + b) / 2; };
export function interval(k: number, n: number, level = 0.95): [number, number] {
  const a = (1 - level) / 2;
  return [k === 0 ? 0 : solve((p) => a - (1 - cdf(n, k - 1, p))), k === n ? 1 : solve((p) => cdf(n, k, p) - a)];
}
