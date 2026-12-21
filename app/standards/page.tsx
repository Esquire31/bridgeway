import type { Metadata } from "next";
import { CommitSection } from "@/components/sections/shared/CommitSection";
import { CtaBand } from "@/components/sections/shared/CtaBand";
import { PageHero } from "@/components/sections/shared/PageHero";
import { CardStack } from "@/components/sections/shared/CardStack";
import { SCOPE_QUESTIONS, STANDARDS, standardSlug } from "@/content/standards";

export const metadata: Metadata = {
  title: "Standards",
  // Built from the list, so a standard added there is named here too.
  description: `The management system standards Bridgeway prepares organisations for: ${STANDARDS.map((s) => s.code).join(", ")}.`,
};

export default function StandardsPage() {
  return (
    <>
      <PageHero word="Standards" title={["Every standard,", <>one <em>sequence.</em></>]}>
        <p className="lead" data-hero>
          Bridgeway works across the management system standards below. Each has its own clauses and its own evidence needs. The path stays the same.
        </p>
        <p className="lead" data-hero>
          Not sure which standard applies? Tell us who is asking for certification and by when. We help you scope it before anything is committed.
        </p>
      </PageHero>

      <section aria-label="Standards list">
        <CardStack
          heading="h2"
          items={STANDARDS.map((s) => ({
            id: standardSlug(s.id), code: s.code, index: s.code, name: s.fullName, text: s.description,
            href: `/standards/${standardSlug(s.id)}`, label: s.shortCode, cta: `About ${s.shortCode}`, image: s.image,
          }))}
        />
      </section>

      <CommitSection id="scope-title" word="Scope" quiet lead="Scope first, price second. Three questions set the boundary before we quote." items={SCOPE_QUESTIONS} />

      <section className="section--tight" style={{ paddingTop: 0 }} aria-label="Start">
        <CtaBand title={["Tell us the standard", <>and the <em>deadline.</em></>]} />
      </section>
    </>
  );
}
