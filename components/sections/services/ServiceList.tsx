import { CardStack } from "@/components/sections/shared/CardStack";
import { PHASES } from "@/content/phases";
import { SERVICES } from "@/content/services";

/* Where a service sits on the six-phase path: "Phase 02 and Phase 03", or after certification. */
const phaseLabel = (phases: number[]) => (phases[0] === 0 ? "After certification" : phases.map((n) => PHASES[n - 1].n).join(" and "));

/* The services as stacking cards: name, its phases, a one-line summary and its photo; each opens the service's page. */
export function ServiceList() {
  return (
    <section aria-label="Service list">
      <CardStack
        heading="h2"
        items={SERVICES.map((s) => ({
          id: s.slug, code: phaseLabel(s.phases), name: s.title, text: s.text,
          href: `/services/${s.slug}`, label: s.word, cta: `About ${s.word.toLowerCase()}`, image: s.image,
        }))}
      />
    </section>
  );
}
