import Reveal from "./Reveal";

const STATS = [
  { value: "3.4x", label: "Average ROAS Lift" },
  { value: "-42%", label: "Wasted Ad Spend" },
  { value: "24/7", label: "Autonomous Optimization" },
];

export default function Metrics() {
  return (
    <section aria-label="Results" className="mx-auto max-w-6xl px-4 py-24">
      <Reveal>
        <ul className="grid gap-8 rounded-3xl border border-white/10 bg-slate-900/50 p-8 text-center backdrop-blur-xl sm:grid-cols-3">
          {STATS.map((stat) => (
            <li key={stat.label}>
              <p className="heading-3 sm:heading-1 bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">{stat.value}</p>
              <p className="title-4 mt-2 text-slate-300">{stat.label}</p>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
