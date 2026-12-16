import { TransitionLink } from "@/components/motion/TransitionLink";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { PHASES } from "@/content/phases";
import { SERVICES } from "@/content/services";
import { pad2 } from "@/lib/format";

/* Where a service sits on the six-phase path: "Phase 02 and Phase 03", or after certification. */
const phaseLabel = (phases: number[]) => (phases[0] === 0 ? "After certification" : phases.map((n) => PHASES[n - 1].n).join(" and "));
const phaseTile = (phases: number[]) => (phases[0] === 0 ? "After" : phases.map(pad2).join("–"));

/* The services as the home page's standards rows (standards-stack.css): number, name, its phases, summary with what the client
   keeps, and an ink/moss tile with its place on the path. PageMotion fans the rows down ([data-fan]); each opens the enquiry. */
export function ServiceList() {
  return (
    <section className="std-fan svc-fan" aria-label="Service list">
      <ol className="std-fan__list" data-fan>
        {SERVICES.map((s, i) => (
          <li className="std-fan__row" data-fan-row key={s.title}>
            <TransitionLink className="std-fan__link" href="/contact">
              <span className="std-fan__nr"><ArrowIcon className="std-fan__arrow" />{pad2(i + 1)}</span>
              <h2 className="std-fan__name">{s.title}</h2>
              <span className="std-fan__tags">{phaseLabel(s.phases)}</span>
              <span className="std-fan__copy">
                <p className="std-fan__text">{s.text}</p>
                <span className="std-fan__label">You keep</span>
                <ul className="std-fan__facts">
                  {s.deliverables.map((d) => <li key={d}>{d}</li>)}
                </ul>
                <span className="std-fan__cta" aria-hidden="true">Discuss this service <ArrowIcon className="std-fan__cta-arrow" /></span>
              </span>
              <span className="std-fan__tile" aria-hidden="true">{phaseTile(s.phases)}</span>
            </TransitionLink>
            <span className="std-fan__shade" data-fan-shade aria-hidden="true" />
          </li>
        ))}
      </ol>
    </section>
  );
}
