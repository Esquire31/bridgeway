import type { Metadata } from "next";
import { SampleDocuments } from "@/components/sections/services/SampleDocuments";
import { ServiceList } from "@/components/sections/services/ServiceList";
import { CtaBand } from "@/components/sections/shared/CtaBand";
import { PageHero } from "@/components/sections/shared/PageHero";
import { SAMPLES } from "@/content/samples";

export const metadata: Metadata = {
  title: "Services",
  description:
    "ISO gap assessment, management system build-out, internal audit, management review support, certification body audit support and surveillance support.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero word="Services" title={["Six services,", <>one <em>path.</em></>]}>
        <p className="lead" data-hero>
          Support runs from gap assessment to the certification body audit. Start where you are; the remaining services follow the same phases, owners and checkpoints.
        </p>
        <p className="lead" data-hero>
          Bridgeway prepares you for certification. Accredited certification bodies issue certificates.
        </p>
      </PageHero>

      <ServiceList />

      <SampleDocuments
        word="Samples"
        lead="One gap, followed through three documents. The company is invented; the documents are the kind you keep."
        items={SAMPLES.filter((s) => s.featured)}
      />

      <section className="section" style={{ paddingTop: 0 }} aria-label="Start">
        <CtaBand title={["Begin with a", <><em>readiness</em> conversation.</>]} />
      </section>
    </>
  );
}
