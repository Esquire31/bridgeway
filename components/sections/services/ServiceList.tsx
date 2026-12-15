import { TransitionLink } from "@/components/motion/TransitionLink";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { PHASES } from "@/content/phases";
import { SERVICES } from "@/content/services";
import { pad2 } from "@/lib/format";

/* Each service placed on the six-phase route (plus the stretch after certification), with what the client keeps. */
function Route({ phases }: { phases: number[] }) {
  const label = phases[0] === 0 ? "After certification" : phases.map((n) => PHASES[n - 1].n).join(" and ");
  return (
    <div className="svc-route">
      <ol className="svc-route__stops" aria-hidden="true">
        {[1, 2, 3, 4, 5, 6, 0].map((n) => (
          <li key={n} className={phases.includes(n) ? "is-on" : undefined}>{n === 0 ? "After" : pad2(n)}</li>
        ))}
      </ol>
      <p className="svc-route__label">{label}</p>
    </div>
  );
}

export function ServiceList() {
  return (
    <section className="section--tight" style={{ paddingTop: 0 }} aria-label="Service list">
      <div className="wrap">
        <div className="service-list">
          {SERVICES.map((s, i) => (
            <article className="service-row" key={s.title}>
              <span className="service-row__num">{pad2(i + 1)}</span>
              <div className="service-row__head">
                <h2>{s.title}</h2>
                <Route phases={s.phases} />
              </div>
              <div className="service-row__body">
                <p>{s.text}</p>
                <h3 className="service-row__kept">You keep</h3>
                <ul className="service-row__deliverables">
                  {s.deliverables.map((d) => <li key={d}>{d}</li>)}
                </ul>
                <TransitionLink className="text-link" href="/contact">
                  Discuss {s.title.toLowerCase().replace(/^iso /, "ISO ")} <ArrowIcon className="text-link__arrow" />
                </TransitionLink>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
