import LeadForm from "./LeadForm";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function FinalCta() {
  return (
    <section className="px-4 py-24">
      <Reveal>
        <SectionHeading title="Find your wasted ad spend" text="Start with a free AI audit of your current marketing." />
        <LeadForm />
      </Reveal>
    </section>
  );
}
