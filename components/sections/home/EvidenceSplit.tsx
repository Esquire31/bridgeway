import { MaskedTitle } from "@/components/ui/MaskedTitle";
import { EVIDENCE_CHECKLIST, EVIDENCE_ROWS } from "@/content/home";
import { pad2 } from "@/lib/format";

export function EvidenceSplit() {
  return (
    <section className="section" id="evidence" aria-labelledby="evidence-title">
      <div className="wrap split">
        <div className="split__media" data-fade-scale>
          <span className="shape shape--1" data-speed="0.6" aria-hidden="true" />
          <span className="shape shape--2" data-speed="-0.5" aria-hidden="true" />
          <span className="shape shape--3" data-speed="0.9" aria-hidden="true" />
          <div className="paper-card" data-reveal>
            {EVIDENCE_ROWS.map(([label, value]) => (
              <div className="paper-card__row" key={label}><span>{label}</span><span>{value}</span></div>
            ))}
          </div>
        </div>
        <div>
          <MaskedTitle id="evidence-title" lines={[<>Evidence, <em>not</em></>, "documents."]} />
          <p className="lead" data-reveal style={{ marginTop: 28 }}>
            A certification file is a trail of decisions, owners and records. We build that trail as the work happens, so the file is never reconstructed in a rush.
          </p>
          <ul className="checklist" data-stagger>
            {EVIDENCE_CHECKLIST.map((c, i) => (
              <li key={c.title}>
                <span className="mono">{pad2(i + 1)}</span>
                <div><b>{c.title}</b><span>{c.text}</span></div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
