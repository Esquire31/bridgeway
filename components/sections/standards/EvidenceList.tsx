import { MegaHead } from "@/components/sections/shared/MegaHead";
import type { Evidence } from "@/content/standards";
import { pad2 } from "@/lib/format";

/* The documents an auditor opens for one standard, as the home page's standards rows (standards-stack.css), fanned down by
   PageMotion: name, the part of the standard that asks for it, what it holds, and what the auditor checks in it. */
export function EvidenceList({ code, items }: { code: string; items: Evidence[] }) {
  return (
    <section className="std-fan evidence-fan" aria-labelledby="evidence-title">
      <MegaHead id="evidence-title" word="Evidence">
        An audit runs on records. These are four an auditor is likely to open for {code}, and what they look for in each.
      </MegaHead>
      <ol className="std-fan__list" data-fan>
        {items.map((e, i) => (
          <li className="std-fan__row" data-fan-row key={e.title}>
            <div className="std-fan__item">
              <span className="std-fan__nr">{pad2(i + 1)}</span>
              <h3 className="std-fan__name">{e.title}</h3>
              <span className="std-fan__tags">{e.area}</span>
              <div className="std-fan__copy std-fan__copy--split">
                <p className="std-fan__text">{e.text}</p>
                <div>
                  <span className="std-fan__label">The auditor checks</span>
                  <ul className="std-fan__facts">
                    {e.checks.map((c) => <li key={c}>{c}</li>)}
                  </ul>
                </div>
              </div>
            </div>
            <span className="std-fan__shade" data-fan-shade aria-hidden="true" />
          </li>
        ))}
      </ol>
    </section>
  );
}
