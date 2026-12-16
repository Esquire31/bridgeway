import type { CSSProperties } from "react";
import { BandSteps } from "@/components/sections/shared/BandSteps";
import { MegaHead } from "@/components/sections/shared/MegaHead";
import { ENGAGEMENT } from "@/content/company";
import { PHASES } from "@/content/phases";

const weeks = ([a, b]: [number, number]) => (a === b ? `Week ${a}` : `Weeks ${a}–${b}`);

/* One engagement drawn as a route plan: each phase is a bar on a shared week ruler, ending at the certification body's audit.
   Headed like the home page's standards: the one-word title across the page, the brief under it. The company page's proof,
   so it sits on the page's moss band (band.css), as Clients does on the home page. */
export function EngagementRoute() {
  const { client, ask, totalWeeks, outcome } = ENGAGEMENT;
  return (
    <section className="section--tight band" data-tone="dark" aria-labelledby="route-title">
      <MegaHead id="route-title" word="Timeline">
        {client}. {ask}
      </MegaHead>
      <div className="wrap">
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
      <BandSteps />
    </section>
  );
}
