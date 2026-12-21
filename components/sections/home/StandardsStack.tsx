import { TransitionLink } from "@/components/motion/TransitionLink";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { pad2 } from "@/lib/format";
import { STANDARDS, standardSlug, unsplashUrl } from "@/content/standards";

/* The standards as rows. On scroll PageMotion rolls the title up and fans the rows down from a tilted stack under the
   first one ([data-fan]). Each row opens that standard's own page. */
export function StandardsStack() {
  return (
    <section className="std-fan" id="standards" aria-labelledby="std-fan-title">
      <div className="mega-title-wrap">
        <h2 className="mega-title" id="std-fan-title">Standards</h2>
      </div>
      <p className="lead std-fan__intro" data-reveal>
        Every standard follows the same path: assessment, design, build-out, internal audit, review and certification body support. Pick the standard your customer or regulator has asked for.
      </p>

      <ol className="std-fan__list" data-fan>
        {STANDARDS.map((s, i) => (
          <li className="std-fan__row" data-fan-row key={s.id}>
            <TransitionLink className="std-fan__link" href={`/standards/${standardSlug(s.id)}`} label={s.shortCode}>
              <span className="std-fan__nr"><ArrowIcon className="std-fan__arrow" />{pad2(i + 1)}</span>
              <h3 className="std-fan__name">{s.name}</h3>
              <span className="std-fan__tags">
                <span>{s.code},</span>
                <span>{s.fullName}</span>
              </span>
              <span className="std-fan__copy">
                <p className="std-fan__text">{s.summary}</p>
                <span className="std-fan__cta" aria-hidden="true">View standard <ArrowIcon className="std-fan__cta-arrow" /></span>
              </span>
              <span className="std-fan__tile std-fan__tile--photo" aria-hidden="true">
                {s.shortCode}
                <img className="std-fan__photo" src={unsplashUrl(s.image, 720)} alt="" loading="lazy" decoding="async" />
              </span>
            </TransitionLink>
            <span className="std-fan__shade" data-fan-shade aria-hidden="true" />
          </li>
        ))}
      </ol>
    </section>
  );
}
