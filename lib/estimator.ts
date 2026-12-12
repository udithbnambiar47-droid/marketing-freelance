/**
 * ILLUSTRATIVE ASSUMPTIONS. Replace with figures from your own client data
 * before publishing. The on page footnote reads from these values.
 */
export const ASSUMPTIONS = {
  baselineRoas: 2.4, // revenue per $1 of ad spend today
  revenueLiftRate: 0.31, // uplift on that revenue
  wastedSpendShare: 0.26, // share of spend that is wasted today
  wasteReductionRate: 0.42, // share of the waste removed (matches the -42% stat)
};

export const SPEND = { min: 5_000, max: 100_000, step: 1_000, initial: 27_000 };

export function estimate(monthlySpend: number) {
  const { baselineRoas, revenueLiftRate, wastedSpendShare, wasteReductionRate } = ASSUMPTIONS;
  return {
    revenueLift: monthlySpend * baselineRoas * revenueLiftRate,
    recovered: monthlySpend * wastedSpendShare * wasteReductionRate,
  };
}

export const usd = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
