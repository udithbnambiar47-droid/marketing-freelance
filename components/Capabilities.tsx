import { Check, Rocket, Users, Workflow } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const CARDS = [
  {
    icon: Users,
    title: "Understand Customers",
    text: "See who is ready to buy and who is about to leave.",
    points: ["Predictive analytics for purchase intent", "One view of every behavioral signal", "Churn risk flagged before customers go"],
  },
  {
    icon: Workflow,
    title: "Automate Campaigns",
    text: "Let agents run the daily work while your team sets direction.",
    points: ["Ad copy that tests and improves itself", "Bidding agents that adjust in real time", "Lifecycle flows running 24/7"],
  },
  {
    icon: Rocket,
    title: "Accelerate Growth",
    text: "Put budget behind the channels that earn it.",
    points: ["Attribution across every touchpoint", "Higher ROAS as spend scales", "Lower customer acquisition cost (CAC)"],
  },
];

export default function Capabilities() {
  return (
    <section id="capabilities" className="mx-auto max-w-6xl px-4 py-24">
      <Reveal>
        <SectionHeading title="One system for the whole funnel" text="Customer insight, campaign execution and growth reporting share the same data." />
        <ul className="grid gap-4 md:grid-cols-3">
          {CARDS.map(({ icon: Icon, title, text, points }) => (
            <li
              key={title}
              className="rounded-3xl border border-white/10 bg-slate-900/50 p-6 backdrop-blur-xl transition duration-500 ease-base hover:-translate-y-1 hover:border-cyan-400/40"
            >
              <Icon aria-hidden className="size-8 text-cyan-400" />
              <h3 className="title-1 mt-6 text-white">{title}</h3>
              <p className="body-3 mt-2 text-slate-400">{text}</p>
              <ul className="mt-6 space-y-3">
                {points.map((point) => (
                  <li key={point} className="body-6 flex gap-2 text-slate-300">
                    <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-emerald-400" />
                    {point}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
