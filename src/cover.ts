// The cover art, computed: the cash of the book's running example (Case 1) under a range
// of starting conditions. Every line starts at the same balance, and the horizontal rule is
// zero. A line is drawn in ledger ink while there is money and in outline once there is none;
// the few that turn upwards again are the plans that reach a profit in time.
//
// The title and author are HTML laid over the art (zh/index.md), so they use the book's
// fonts and stay text; the art is drawn on light paper and the stylesheet turns it for the
// dark theme.
import { COMPANY, PLANS, run } from "./sim/company.ts";

const W = 400, H = 600, PAPER = "#f4f4f2", INK = "#0d0d0d", ZERO = 430;
export const INDIGO = "#3d3f94";

export function coverArt(): string {
  const out: string[] = [], y = (cash: number) => ZERO - cash * 0.00112, x = (m: number) => 34 + (m / 24) * (W - 34);
  for (let i = 0; i < 15; i++) {
    const churn = 0.012 + i * 0.0062, plan = PLANS[2];
    const months = run(plan, 24, { ...COMPANY, churn, fixed: 14_500 + i * 420 });
    const pts: Array<[number, number]> = [[0, COMPANY.cash], ...months.map((m) => [m.month, m.cash] as [number, number])];
    let above = "", below = "";
    pts.slice(1).forEach(([m, c], k) => {
      const [m0, c0] = pts[k];
      const seg = (a: [number, number], b: [number, number]) => `M${x(a[0]).toFixed(1)} ${y(a[1]).toFixed(1)}L${x(b[0]).toFixed(1)} ${y(b[1]).toFixed(1)}`;
      if (c0 >= 0 && c >= 0) above += seg([m0, c0], [m, c]);
      else if (c0 < 0 && c < 0) below += seg([m0, c0], [m, c]);
      else { const t = m0 + c0 / (c0 - c); const z: [number, number] = [t, 0]; if (c0 >= 0) { above += seg([m0, c0], z); below += seg(z, [m, c]); out.push(`<circle cx="${x(t).toFixed(1)}" cy="${ZERO}" r="3.6" fill="${PAPER}" stroke="${INDIGO}" stroke-width="1.8"/>`); } else { below += seg([m0, c0], z); above += seg(z, [m, c]); } }
    });
    out.unshift(`<path d="${above}" stroke="${INDIGO}" stroke-width="2" stroke-opacity=".9"/>`, below ? `<path d="${below}" stroke="${INK}" stroke-width="1.1" stroke-opacity=".5" stroke-dasharray="1.5 4"/>` : "");
  }
  const rules = Array.from({ length: 9 }, (_v, i) => i * 40 + 270).filter((v) => v !== ZERO).map((v) => `<path d="M0 ${v}H${W}" stroke="${INK}" stroke-width=".6" stroke-opacity=".14"/>`).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="${PAPER}"/><g fill="none" stroke-linecap="round">${rules}<path d="M34 250V${H}" stroke="${INDIGO}" stroke-width=".9" stroke-opacity=".5"/><path d="M0 ${ZERO}H${W}" stroke="${INK}" stroke-width="1.6"/>${out.join("")}<circle cx="34" cy="${y(COMPANY.cash).toFixed(1)}" r="5.5" fill="${INDIGO}"/></g></svg>`;
}
