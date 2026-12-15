import { MaskedTitle } from "@/components/ui/MaskedTitle";
import { EVIDENCE_CHECKLIST, EVIDENCE_RECORD } from "@/content/home";
import { pad2 } from "@/lib/format";

export function EvidenceSplit() {
  return (
    <section className="section" id="evidence" aria-labelledby="evidence-title">
      <div className="wrap split">
        <div className="split__media" data-fade-scale>
          <figure className="paper-card" data-reveal>
            <figcaption className="paper-card__head"><span>{EVIDENCE_RECORD.title}</span><span>{EVIDENCE_RECORD.ref}</span></figcaption>
            <dl>
              {EVIDENCE_RECORD.rows.map(([label, value]) => (
                <div className="paper-card__row" key={label}><dt>{label}</dt><dd>{value}</dd></div>
              ))}
            </dl>
          </figure>
          <p className="split__caption">A sample line from a gap register</p>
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
