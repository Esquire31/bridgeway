import { TransitionLink } from "@/components/motion/TransitionLink";
import { STANDARDS } from "@/content/standards";

export function StandardsList() {
  return (
    <section className="section--tight" style={{ paddingTop: 0 }} aria-label="Standards list">
      <div className="wrap">
        <div className="std-list">
          {STANDARDS.map((s) => (
            <TransitionLink className="std-row" href="/contact" key={s.code}>
              <span className="std-row__code">{s.code}</span>
              <h2>{s.fullName}</h2>
              <p>{s.description}</p>
            </TransitionLink>
          ))}
        </div>
      </div>
    </section>
  );
}
