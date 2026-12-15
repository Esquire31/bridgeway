import type { CSSProperties } from "react";
import { MaskedTitle } from "@/components/ui/MaskedTitle";
import { ENGAGEMENT } from "@/content/company";
import { PHASES } from "@/content/phases";

const weeks = ([a, b]: [number, number]) => (a === b ? `Week ${a}` : `Weeks ${a}–${b}`);

/* One engagement drawn as a route plan: each phase is a bar on a shared week ruler, ending at the certification body's audit. */
export function EngagementRoute() {
  const { client, ask, totalWeeks, outcome } = ENGAGEMENT;
  return (
    <section className="section" aria-labelledby="route-title">
      <div className="wrap">
        <div className="section__head">
          <MaskedTitle id="route-title" lines={["One engagement,", <>end to <em>end.</em></>]} />
          <p className="lead" data-reveal>
            {client}. {ask}
          </p>
        </div>
        <ol className="route" data-stagger style={{ "--total": totalWeeks } as CSSProperties}>
          {PHASES.map((p, i) => {
            const [s, e] = ENGAGEMENT.weeks[i];
            return (
              <li className="route__row" key={p.n}>
                <span className="route__phase"><span className="route__n">{p.n}</span>{p.title}</span>
                <span className="route__track" aria-hidden="true">
                  <span className="route__bar" style={{ "--s": s, "--e": e } as CSSProperties} />
                </span>
                <span className="route__weeks">{weeks([s, e])}</span>
              </li>
            );
          })}
        </ol>
        <p className="route__outcome" data-reveal>{outcome}</p>
      </div>
    </section>
  );
}
