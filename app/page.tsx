import type { Metadata } from "next";
import { SectionRail } from "@/components/effects/SectionRail";
import { ClientsSection, HAS_CLIENTS } from "@/components/sections/home/ClientsSection";
import { EvidenceSection } from "@/components/sections/home/EvidenceSection";
import { FaqSection } from "@/components/sections/home/FaqSection";
import { FAQS } from "@/content/home";
import { faqJsonLd } from "@/lib/jsonLd";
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

// Section ids (top, why, phases, standards, evidence, clients, faq, contact-cta) are the SectionRail's stations.
const FAQ_JSON_LD = faqJsonLd(FAQS);

export default function HomePage() {
  return (
    <>
      <Hero />
      <StandardsMarquee />
      <WhyStatement />
      <PhaseDeck />
      <StandardsStack />
      <EvidenceSection />
      <ClientsSection />
      <FaqSection />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: FAQ_JSON_LD }} />
      <section className="section--tight" id="contact-cta" style={{ paddingTop: 0 }} aria-labelledby="cta-title">
        <CtaBand id="cta-title" title={["Tell us the standard", <>and the <em>deadline.</em></>]} />
      </section>
      <SectionRail withClients={HAS_CLIENTS} />
    </>
  );
}
