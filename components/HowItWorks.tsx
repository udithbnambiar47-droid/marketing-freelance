import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const STEPS = [
  { title: "Audit your data", text: "We review your ad accounts, analytics and CRM to find wasted spend and missed signals." },
  { title: "Build your system", text: "We connect your sources and set up agents for bidding, creative and lifecycle messages." },
  { title: "Launch and improve", text: "Campaigns go live, agents tune them around the clock and your team reviews the results." },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="mx-auto max-w-6xl px-4 py-24">
      <Reveal>
        <SectionHeading title="How it works" text="Three steps from your first audit to campaigns that keep improving." />
        <ol className="grid gap-4 md:grid-cols-3">
          {STEPS.map((step, i) => (
            <li key={step.title} className="rounded-3xl border border-white/10 bg-slate-900/50 p-6 transition duration-500 ease-base hover:-translate-y-1 hover:border-emerald-400/40">
              <span aria-hidden className="heading-5 text-emerald-400">{`0${i + 1}`}</span>
              <h3 className="title-1 mt-4 text-white">{step.title}</h3>
              <p className="body-3 mt-2 text-slate-400">{step.text}</p>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}
