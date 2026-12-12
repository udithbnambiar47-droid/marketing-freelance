"use client";

import { useState } from "react";
import { PiggyBank, TrendingUp } from "lucide-react";
import { ASSUMPTIONS, SPEND, estimate, usd } from "@/lib/estimator";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function RoiEstimator() {
  const [spend, setSpend] = useState(SPEND.initial);
  const { revenueLift, recovered } = estimate(spend);
  const fill = ((spend - SPEND.min) / (SPEND.max - SPEND.min)) * 100;
  const pct = (n: number) => `${Math.round(n * 100)}%`;

  const results = [
    { icon: TrendingUp, label: "AI-Driven Revenue Lift", value: revenueLift, color: "text-emerald-400" },
    { icon: PiggyBank, label: "Wasted Spend Recovered", value: recovered, color: "text-cyan-400" },
  ];

  return (
    <section id="impact" className="mx-auto max-w-4xl px-4 py-24">
      <Reveal>
        <SectionHeading title="Estimate your monthly impact" text="Move the slider to match your current ad budget." />
        <div className="rounded-3xl border border-white/10 bg-slate-900/50 p-6 backdrop-blur-xl sm:p-10">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <label htmlFor="spend" className="title-4 text-slate-300">Current Monthly Ad Spend</label>
            <output htmlFor="spend" className="heading-4 text-white tabular-nums">{usd(spend)}</output>
          </div>
          <input
            id="spend"
            type="range"
            min={SPEND.min}
            max={SPEND.max}
            step={SPEND.step}
            value={spend}
            onChange={(e) => setSpend(Number(e.target.value))}
            aria-valuetext={`${usd(spend)} per month`}
            style={{ background: `linear-gradient(to right, var(--color-cyan-400) ${fill}%, var(--color-slate-700) ${fill}%) center / 100% 8px no-repeat` }}
            className="mt-6 h-6 w-full cursor-pointer appearance-none rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400 [&::-moz-range-thumb]:size-6 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-4 [&::-moz-range-thumb]:border-cyan-400 [&::-moz-range-thumb]:bg-white [&::-webkit-slider-thumb]:size-6 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-4 [&::-webkit-slider-thumb]:border-cyan-400 [&::-webkit-slider-thumb]:bg-white"
          />
          <div className="caption-5 mt-2 flex justify-between text-slate-500">
            <span>$5k</span>
            <span>$100k</span>
          </div>

          <dl className="mt-8 grid gap-4 sm:grid-cols-2">
            {results.map(({ icon: Icon, label, value, color }) => (
              <div key={label} className="rounded-2xl border border-white/10 bg-slate-950 p-6">
                <dt className="title-4 flex items-center gap-2 text-slate-400">
                  <Icon aria-hidden className={`size-4 ${color}`} />
                  {label}
                </dt>
                <dd className={`heading-3 mt-3 tabular-nums ${color}`}>{usd(value)}</dd>
                <dd className="caption-5 mt-1 text-slate-500">projected per month</dd>
              </div>
            ))}
          </dl>

          <p className="caption-5 mt-6 text-slate-500">
            Illustrative estimate, not a guarantee. Assumes a current ROAS of {ASSUMPTIONS.baselineRoas}x, a {pct(ASSUMPTIONS.revenueLiftRate)} revenue lift, {pct(ASSUMPTIONS.wastedSpendShare)} of spend wasted today and {pct(ASSUMPTIONS.wasteReductionRate)} of that waste removed.
          </p>
        </div>
      </Reveal>
    </section>
  );
}
