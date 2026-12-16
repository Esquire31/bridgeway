import { PHASES } from "@/content/phases";

/* Set like the standards stack below it. The one-word title and lead stay pinned on the left while the phase cards arrive on the right. */
export function PhaseDeck() {
  return (
    <section className="section deck-section" id="phases" style={{ paddingTop: 0, paddingBottom: 0 }} aria-labelledby="phases-title">
      <div className="deck-layout">
        <div className="deck__head">
          <div className="mega-title-wrap">
            <h2 className="mega-title" id="phases-title">Phases</h2>
          </div>
          <p className="lead" data-reveal>
            Six phases. Every phase has one owner, a short list of what we need from you, and a checkpoint that leaves a record.
          </p>
        </div>

        <ol className="deck" aria-label="Phases">
          {PHASES.map((p, i) => (
            <li key={p.n}>
              <article className={i % 2 === 0 ? "deck__card deck__card--ink" : "deck__card deck__card--moss"}>
                <div className="deck__top">
                  <span className="deck__num">{p.n}</span>
                  <h3>{p.title}</h3>
                </div>
                <div className="deck__body">
                  <p>{p.text}</p>
                  <dl>
                    <div><dt>You provide</dt><dd>{p.provide}</dd></div>
                    <div><dt>Checkpoint</dt><dd>{p.checkpoint}</dd></div>
                  </dl>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
