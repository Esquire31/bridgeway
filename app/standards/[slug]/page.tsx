import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { FaqSection } from "@/components/sections/home/FaqSection";
import { CommitSection } from "@/components/sections/shared/CommitSection";
import { CtaBand } from "@/components/sections/shared/CtaBand";
import { HeroPhoto } from "@/components/sections/shared/HeroPhoto";
import { PageHero } from "@/components/sections/shared/PageHero";
import { EvidenceList } from "@/components/sections/standards/EvidenceList";
import { PhaseRoad } from "@/components/sections/standards/PhaseRoad";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { lowerFirst } from "@/content/home";
import { STANDARD_PAGES, STANDARDS, standardSlug } from "@/content/standards";
import { faqJsonLd } from "@/lib/jsonLd";

type Props = { params: Promise<{ slug: string }> };

// Only the listed standards exist; any other slug is a 404.
export const dynamicParams = false;
export const generateStaticParams = () => STANDARDS.map((s) => ({ slug: standardSlug(s.id) }));

const findStandard = async (params: Props["params"]) => {
  const { slug } = await params;
  return STANDARDS.find((s) => standardSlug(s.id) === slug);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = await findStandard(params);
  if (!s) return {};
  return {
    title: `${s.shortCode} certification preparation`,
    description: `Bridgeway prepares organisations for ${s.code} ${lowerFirst(s.fullName)} certification: gap assessment, build-out, internal audit and certification body audit support. ${s.summary}`,
    alternates: { canonical: `/standards/${standardSlug(s.id)}` },
  };
}

export default async function StandardPage({ params }: Props) {
  const s = await findStandard(params);
  if (!s) notFound();
  const page = STANDARD_PAGES[s.id];
  const discuss = { label: `Discuss ${s.shortCode}`, href: `/contact?standard=${s.id}` };

  return (
    <>
      <PageHero
        word={s.shortCode}
        title={[`${s.code},`, <em key="n">{lowerFirst(s.fullName)}.</em>]}
        media={<HeroPhoto image={s.image} />}
      >
        <p className="lead" data-hero>{s.description}</p>
        <p className="lead" data-hero>{page.who}</p>
        <div className="page-hero__actions" data-hero>
          <TransitionLink className="btn" href={discuss.href}>
            {discuss.label} <ArrowIcon />
          </TransitionLink>
        </div>
      </PageHero>

      <CommitSection
        id="covers-title"
        word="Requirements"
        lead={`The requirements a certification body audits you against for ${s.shortCode}, beyond the clauses every management system shares.`}
        items={page.covers}
      />

      <EvidenceList code={s.shortCode} items={page.evidence} />

      <PhaseRoad
        lead={`${s.shortCode} follows the same path as every standard we prepare for. Bridgeway prepares you; an accredited certification body audits you and issues the certificate.`}
      />

      <CommitSection id="gaps-title" word="Gaps" quiet lead={`Common gaps in ${s.shortCode} preparation, and what closes each one.`} items={page.gaps} />

      <FaqSection items={page.faqs} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(page.faqs) }} />

      <section className="section--tight" style={{ paddingTop: 0 }} aria-label="Start">
        <CtaBand title={["Preparing for", <em key="c">{s.shortCode}?</em>]} {...discuss} />
      </section>
    </>
  );
}
