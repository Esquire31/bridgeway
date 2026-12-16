import { TransitionLink } from "@/components/motion/TransitionLink";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { STANDARDS, standardSlug } from "@/content/standards";

export function StandardsList() {
  return (
    <section className="section--tight" style={{ paddingTop: 0 }} aria-label="Standards list">
      <div className="wrap">
        <div className="std-list">
          {STANDARDS.map((s) => (
            <TransitionLink className="std-row" id={standardSlug(s.id)} href={`/standards/${standardSlug(s.id)}`} label={s.shortCode} key={s.code}>
              <span className="std-row__code">{s.code}</span>
              <h2>{s.fullName}</h2>
              <div className="std-row__body">
                <p>{s.description}</p>
                <span className="std-row__cta">About {s.shortCode} <ArrowIcon className="text-link__arrow" /></span>
              </div>
            </TransitionLink>
          ))}
        </div>
      </div>
    </section>
  );
}
