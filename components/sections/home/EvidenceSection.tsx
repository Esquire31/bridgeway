import { MegaHead } from "@/components/sections/shared/MegaHead";
import { EVIDENCE_RECORD } from "@/content/home";

/* Evidence, headed like the standards above it: one line of a gap register as a full-width ink panel. With a mouse, the cell
   under the pointer grows and opens its note; tabIndex gives the keyboard the same. On touch screens the notes always show. */
export function EvidenceSection() {
  return (
    <section className="section" id="evidence" aria-labelledby="evidence-title">
      <MegaHead id="evidence-title" word="Evidence">
        A certification file is a trail of decisions, owners and records. We build that trail as the work happens, so the file is never reconstructed in a rush.
      </MegaHead>
      <figure className="record" data-reveal>
        <figcaption className="record__head"><span>{EVIDENCE_RECORD.title}</span><span>{EVIDENCE_RECORD.ref}</span></figcaption>
        <dl className="record__cells">
          {EVIDENCE_RECORD.rows.map(([label, value, note]) => (
            <div className={label === "Status" ? "record__cell record__cell--moss" : "record__cell"} key={label} tabIndex={0}>
              <dt>{label}</dt>
              <dd className="record__value">{value}</dd>
              <dd className="record__note"><span>{note}</span></dd>
            </div>
          ))}
        </dl>
      </figure>
    </section>
  );
}
