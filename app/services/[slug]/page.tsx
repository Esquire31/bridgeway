import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FaqSection } from "@/components/sections/home/FaqSection";
import { SampleDocuments } from "@/components/sections/services/SampleDocuments";
import { ServiceExchange } from "@/components/sections/services/ServiceExchange";
import { NextService, ServicePath } from "@/components/sections/services/ServicePath";
import { CommitSection } from "@/components/sections/shared/CommitSection";
import { CtaBand } from "@/components/sections/shared/CtaBand";
import { HeroPhoto } from "@/components/sections/shared/HeroPhoto";
import { PageHero } from "@/components/sections/shared/PageHero";
import { SAMPLES } from "@/content/samples";
import { SERVICES } from "@/content/services";
import { faqJsonLd } from "@/lib/jsonLd";

type Props = { params: Promise<{ slug: string }> };

// Only the six services exist; any other slug is a 404.
export const dynamicParams = false;
export const generateStaticParams = () => SERVICES.map((s) => ({ slug: s.slug }));

const findService = async (params: Props["params"]) => {
  const { slug } = await params;
  return SERVICES.find((s) => s.slug === slug);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = await findService(params);
  if (!s) return {};
  return { title: s.title, description: s.text, alternates: { canonical: `/services/${s.slug}` } };
}

export default async function ServicePage({ params }: Props) {
  const s = await findService(params);
  if (!s) notFound();

  return (
    <>
      <PageHero
        word={s.word}
        title={[s.headline[0], <em key="h">{s.headline[1]}</em>]}
        media={<HeroPhoto image={s.image} />}
        under={<ServicePath current={s.slug} />}
      >
        <p className="lead" data-hero>{s.text}</p>
        <p className="lead" data-hero>{s.when}</p>
      </PageHero>

      <CommitSection id="steps-title" word="Steps" lead="What happens, in order, and what each step leaves you with." items={s.steps} />

      <ServiceExchange provide={s.provide} keep={s.keep} />

      <SampleDocuments
        word="Sample"
        lead="The kind of document you keep from this service. The company in it is invented."
        items={SAMPLES.filter((d) => d.service === s.slug)}
      />

      <FaqSection items={s.faqs} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(s.faqs) }} />

      <section className="section--tight" style={{ paddingTop: 0 }} aria-label="Start">
        <CtaBand title={["Start with", <em key="c">a conversation.</em>]} />
      </section>

      <NextService current={s.slug} />
    </>
  );
}
