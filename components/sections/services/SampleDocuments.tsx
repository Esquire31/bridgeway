import { MegaHead } from "@/components/sections/shared/MegaHead";
import { SAMPLES, type SampleBlock } from "@/content/samples";

/* The tab on a sheet's edge that a note points at. Hidden from screen readers: the notes name the line they are about. */
const Flag = ({ n }: { n?: number }) => (n ? <span className="sample__flag" aria-hidden="true">{n}</span> : null);

function Block({ block }: { block: SampleBlock }) {
  if (block.kind === "table") {
    return (
      <table className="sample__table">
        <thead><tr>{block.cols.map((c) => <th scope="col" key={c}>{c}</th>)}</tr></thead>
        <tbody>
          {block.rows.map((r) => (
            <tr className={r.flag ? "is-flagged" : undefined} key={r.ref}>
              <td>{r.ref}</td>
              <td>{r.text}{r.detail && <small>{r.detail}</small>}</td>
              <td>{r.owner}</td>
              <td>{r.when}<Flag n={r.flag} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  }
  if (block.kind === "fields") {
    return (
      <dl className="sample__fields">
        {block.fields.map((f) => (
          <div className={f.flag ? "is-flagged" : undefined} key={f.label}><dt>{f.label}</dt><dd>{f.value}<Flag n={f.flag} /></dd></div>
        ))}
      </dl>
    );
  }
  return (
    <ul className="sample__checks" role="list">
      {block.checks.map((c) => (
        <li key={c.label}>
          <span>{c.label}</span>
          <b>{c.sampled - c.missed.length} of {c.sampled}</b>
          <span className="sample__boxes" aria-hidden="true">
            {Array.from({ length: c.sampled }, (_, i) => <i className={c.missed.includes(i) ? "is-missed" : undefined} key={i} />)}
          </span>
        </li>
      ))}
    </ul>
  );
}

/* What a client keeps, shown rather than described: one gap followed through three sample documents. Each sheet lies on an
   ink or moss tile (the standards tiles' contour lines); numbered tabs on its edge match the notes beside it. */
export function SampleDocuments() {
  return (
    <section className="section samples" aria-labelledby="samples-title">
      <MegaHead id="samples-title" word="Samples">
        One gap, followed through three documents. The company is invented; the documents are the kind you keep.
      </MegaHead>
      <div className="wrap samples__list">
        {SAMPLES.map((s) => (
          <article className="sample" key={s.title}>
            <div className="sample__tile" data-fade-scale>
              <div className="sample__sheet">
                <p className="sample__head"><b>{s.title}</b><span>{s.scope}</span><span>Sample</span></p>
                {s.blocks.map((b, i) => <Block block={b} key={i} />)}
              </div>
            </div>
            <div className="sample__copy">
              <h3>{s.title}</h3>
              <p className="sample__text">{s.text}</p>
              <ol className="sample__notes" role="list">
                {s.notes.map((n, i) => <li key={n}><span className="sample__key" aria-hidden="true">{i + 1}</span>{n}</li>)}
              </ol>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
