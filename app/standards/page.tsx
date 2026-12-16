import type { Metadata } from "next";
import { CommitSection } from "@/components/sections/shared/CommitSection";
import { CtaBand } from "@/components/sections/shared/CtaBand";
import { PageHero } from "@/components/sections/shared/PageHero";
import { StandardsList } from "@/components/sections/standards/StandardsList";
import { SCOPE_QUESTIONS } from "@/content/standards";

export const metadata: Metadata = {
  title: "Standards",
  description:
    "The management system standards Bridgeway prepares organisations for: ISO 27001, 9001, 14001, 45001, 42001, 27701, 22301, 13485 and ISO/IEC 20000-1.",
};

export default function StandardsPage() {
  return (
    <>
      <PageHero word="Standards" title={["Nine standards,", <>one <em>sequence.</em></>]}>
        <p className="lead" data-hero>
          Bridgeway works across the management system standards below. Each has its own clauses and its own evidence needs. The path stays the same.
        </p>
        <p className="lead" data-hero>
          Not sure which standard applies? Tell us who is asking for certification and by when. We help you scope it before anything is committed.
        </p>
      </PageHero>

      <StandardsList />

      <CommitSection id="scope-title" word="Scope" quiet lead="Scope first, price second. Three questions set the boundary before we quote." items={SCOPE_QUESTIONS} />

      <section className="section--tight" style={{ paddingTop: 0 }} aria-label="Start">
        <CtaBand title={["Tell us the standard", <>and the <em>deadline.</em></>]} />
      </section>
    </>
  );
}
