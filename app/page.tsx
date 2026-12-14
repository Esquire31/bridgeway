import type { Metadata } from "next";
import { SectionRail } from "@/components/effects/SectionRail";
import { EvidenceSplit } from "@/components/sections/home/EvidenceSplit";
import { Hero } from "@/components/sections/home/Hero";
import { PhaseDeck } from "@/components/sections/home/PhaseDeck";
import { StandardsStack } from "@/components/sections/home/StandardsStack";
import { StandardsMarquee } from "@/components/sections/home/StandardsMarquee";
import { WhyStatement } from "@/components/sections/home/WhyStatement";
import { CtaBand } from "@/components/sections/shared/CtaBand";

export const metadata: Metadata = {
  title: { absolute: "Bridgeway | ISO certification preparation" },
  description:
    "Bridgeway prepares your company for ISO certification through a visible path: phases, named owners and checkpoints. Bridgeway does not certify; accredited certification bodies issue certificates.",
};

// Section ids (top, why, phases, standards, evidence, contact-cta) are the SectionRail's stations.
export default function HomePage() {
  return (
    <>
      <Hero />
      <StandardsMarquee />
      <WhyStatement />
      <PhaseDeck />
      <StandardsStack />
      <EvidenceSplit />
      <section className="section--tight" id="contact-cta" style={{ paddingTop: 0 }} aria-labelledby="cta-title">
        <CtaBand id="cta-title" title={["Tell us the standard", <>and the <em>deadline.</em></>]} />
      </section>
      <SectionRail />
    </>
  );
}
