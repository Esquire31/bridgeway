import { TransitionLink } from "@/components/motion/TransitionLink";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { MaskedTitle } from "@/components/ui/MaskedTitle";
import { STANDARDS } from "@/content/standards";

export function StandardsGrid() {
  return (
    <section className="section" id="standards" aria-labelledby="standards-title">
      <div className="wrap">
        <div className="section__head">
          <div>
            <MaskedTitle id="standards-title" lines={["Nine standards,", <><em>one</em> sequence.</>]} />
          </div>
          <p className="lead" data-reveal>
            Every standard follows the same path: assessment, design, build-out, internal audit, review and certification body support. Pick the standard your customer or regulator has asked for.
          </p>
        </div>

        <div className="standards" data-stagger>
          {STANDARDS.map((s) => (
            <TransitionLink className="std-card" href="/standards" key={s.code}>
              <span className="std-card__top"><span className="std-card__code">{s.code}</span><ArrowIcon className="std-card__arrow" /></span>
              <span className="std-card__body"><h3>{s.name}</h3><p>{s.summary}</p></span>
            </TransitionLink>
          ))}
        </div>
      </div>
    </section>
  );
}
