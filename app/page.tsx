import Capabilities from "@/components/Capabilities";
import FinalCta from "@/components/FinalCta";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Metrics from "@/components/Metrics";
import Navbar from "@/components/Navbar";
import RoiEstimator from "@/components/RoiEstimator";
import TaglineReveal from "@/components/TaglineReveal";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <Capabilities />
        <TaglineReveal />
        <RoiEstimator />
        <Metrics />
        <HowItWorks />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
