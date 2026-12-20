import type { CSSProperties } from "react";
import { BandSteps } from "@/components/sections/shared/BandSteps";
import { QuoteTabs } from "@/components/sections/home/QuoteTabs";
import { TESTIMONIALS } from "@/content/testimonials";

const WORD = "Clients";
/** Whether the section shows at all: the home page's progress rail gives it a station only then. */
export const HAS_CLIENTS = TESTIMONIALS.length > 0;

/* Clients, the page's one full-width band of colour, set like the phases: the one-word title and lead pinned on the left, one
   quote at a time on the right, led by its proof. data-tone tells the progress rail it is over a dark band. */
export function ClientsSection() {
  if (!HAS_CLIENTS) return null;
  return (
    <section className="section--tight band clients" id="clients" data-tone="dark" aria-labelledby="clients-title">
      <div className="deck-layout">
        <div className="deck__head">
          <div className="mega-title-wrap">
            <h2 className="mega-title" id="clients-title" style={{ "--chars": WORD.length } as CSSProperties}>{WORD}</h2>
          </div>
          <p className="lead" data-reveal>What the people who ran the system say once the certification body has been and gone.</p>
        </div>
        <QuoteTabs items={TESTIMONIALS} />
      </div>
      <BandSteps />
    </section>
  );
}
