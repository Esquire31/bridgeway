import type { Metadata } from "next";
import { EngagementRoute } from "@/components/sections/company/EngagementRoute";
import { PeopleList } from "@/components/sections/company/PeopleList";
import { CommitSection } from "@/components/sections/shared/CommitSection";
import { CtaBand } from "@/components/sections/shared/CtaBand";
import { PageHero } from "@/components/sections/shared/PageHero";
import { OWNERSHIP, VALUES } from "@/content/company";

export const metadata: Metadata = {
  title: "Company",
  description:
    "Who runs a Bridgeway engagement, what one looks like from gap assessment to the certification body audit, and what you can hold us to.",
};

export default function CompanyPage() {
  return (
    <>
      <PageHero word="Company" title={["A consultancy that", <>shows its <em>work.</em></>]}>
        <p className="lead" data-hero>
          Certification is an evidence-building project with a visible path. Our job is to make that path clear, to name who owns each step, and to hand the system back in working order.
        </p>
      </PageHero>

      <PeopleList />

      <CommitSection id="values-title" word="Values" lead="What you can hold us to, from the first call to the certification body audit." items={VALUES} />

      <EngagementRoute />

      <CommitSection
        id="how-title"
        word="Ownership"
        quiet
        lead="The system only works if the people who run it understand it. We build it with your owners, so it keeps working after we step back."
        items={OWNERSHIP}
      />

      <section className="section--tight" style={{ paddingTop: 0 }} aria-label="Start">
        <CtaBand title={["Start with a", <em>conversation.</em>]} />
      </section>
    </>
  );
}
