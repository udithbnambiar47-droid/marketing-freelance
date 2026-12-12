import LeadForm from "./LeadForm";

export default function Hero() {
  return (
    <section className="relative isolate -mt-20 overflow-hidden px-4 pt-48 pb-24 text-center">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_50%_20%,rgb(34_211_238/0.16),transparent_70%),radial-gradient(40%_40%_at_20%_45%,rgb(52_211_153/0.10),transparent_70%),radial-gradient(40%_40%_at_80%_45%,rgb(34_211_238/0.08),transparent_70%)]"
      />
      <p className="caption-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-emerald-300">
        <span aria-hidden className="size-2 rounded-full bg-emerald-400" />
        Autonomous Growth Engine
      </p>
      <h1 className="heading-3 sm:heading-1 mx-auto mt-6 max-w-[680px] bg-gradient-to-r from-white to-[#9B9B9B] bg-clip-text pb-1 text-transparent">
        Marketing, powered <br />
        by intelligence.
      </h1>
      <p className="body-3 mx-auto mt-6 max-w-[680px] text-balance text-slate-400">
        We build AI-powered marketing systems that help businesses understand customers, automate campaigns and accelerate growth.
      </p>
      <div id="audit" className="mt-8">
        <LeadForm />
      </div>
      <p className="caption-5 mt-4 text-slate-500">3.4x average ROAS lift. 24/7 autonomous optimization.</p>
    </section>
  );
}
