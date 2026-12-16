import type { Metadata } from "next";
import { SectionRail } from "@/components/effects/SectionRail";
import { ClientsSection, HAS_CLIENTS } from "@/components/sections/home/ClientsSection";
import { EvidenceSplit } from "@/components/sections/home/EvidenceSplit";
import { FaqSection } from "@/components/sections/home/FaqSection";
import { FAQS } from "@/content/home";
import { faqJsonLd } from "@/lib/jsonLd";
import { HERO_VARIANTS, HeroSwitch } from "@/components/sections/home/HeroVariants";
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
// TEMP: ?hero=<id> picks a hero variant to compare (components/sections/home/HeroVariants.tsx).
const FAQ_JSON_LD = faqJsonLd(FAQS);

export default async function HomePage({ searchParams }: { searchParams: Promise<{ hero?: string }> }) {
  const { hero } = await searchParams;
  const variant = HERO_VARIANTS.find((v) => v.id === hero) ?? HERO_VARIANTS[0];
  return (
    <>
      <variant.Component />
      <HeroSwitch active={variant.id} />
      <StandardsMarquee />
      <WhyStatement />
      <PhaseDeck />
      <StandardsStack />
      <EvidenceSplit />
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
