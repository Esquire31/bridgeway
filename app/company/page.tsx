import type { Metadata } from "next";
import { ValuesGrid } from "@/components/sections/company/ValuesGrid";
import { CommitSection } from "@/components/sections/shared/CommitSection";
import { CtaBand } from "@/components/sections/shared/CtaBand";
import { PageHero } from "@/components/sections/shared/PageHero";
import { OWNERSHIP } from "@/content/company";

export const metadata: Metadata = {
  title: "Company",
  description:
    "How Bridgeway works: the path is the product, evidence over claims, one clear next step, and an honest account of our role in certification.",
};

export default function CompanyPage() {
  return (
    <>
      <PageHero word="Company" title={["A consultancy that", <>shows its <em>work.</em></>]}>
        <p className="lead" data-hero>
          Certification is an evidence-building project with a visible path. Our job is to make that path clear, to name who owns each step, and to hand the system back in working order.
        </p>
      </PageHero>

      <ValuesGrid />

      <CommitSection
        id="how-title"
        title={["Ownership", <>stays <em>with you.</em></>]}
        lead="The system only works if the people who run it understand it. We build it with your owners, so it keeps working after we step back."
        items={OWNERSHIP}
      />

      <section className="section--tight" style={{ paddingTop: 0 }} aria-label="Start">
        <CtaBand title={["Start with a", <em>conversation.</em>]} />
      </section>
    </>
  );
}
