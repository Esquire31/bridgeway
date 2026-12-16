import type { CSSProperties } from "react";
import { MegaHead } from "@/components/sections/shared/MegaHead";
import { PHASES } from "@/content/phases";
import { roadPath, stopX } from "@/lib/road";

const ROAD = roadPath(PHASES.length);

/* The six phases as a winding road: it paints itself as you scroll, and each phase's flag goes up and its card pops in as the
   paint reaches it (PageMotion, which also redraws the road at its real size; this stretched one shows without JS). Each card
   stands on its flag's side, where the road bends toward it. */
export function PhaseRoad({ lead }: { lead: string }) {
  return (
    <section className="section" aria-labelledby="path-title">
      <MegaHead id="path-title" word="Phases">{lead}</MegaHead>
      <div className="phase-road">
        <svg className="phase-road__map" viewBox={`0 0 100 ${100 * PHASES.length}`} preserveAspectRatio="none" aria-hidden="true">
          <path className="phase-road__plan" d={ROAD} />
          <path className="phase-road__paint" d={ROAD} pathLength={1} />
          <path className="phase-road__lane" d={ROAD} />
        </svg>
        <ol className="phase-road__stops" style={{ "--n": PHASES.length } as CSSProperties}>
          {PHASES.map((p, i) => (
            <li className="phase-road__stop" key={p.n} style={{ "--k": stopX(i) / 100 } as CSSProperties}>
              <span className="phase-road__flag" aria-hidden="true"><span>{String(i + 1).padStart(2, "0")}</span></span>
              <article className="phase-road__card">
                <span className="phase-road__num">{p.n}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
