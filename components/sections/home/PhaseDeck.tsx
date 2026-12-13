import { MaskedTitle } from "@/components/ui/MaskedTitle";
import { PHASES } from "@/content/phases";

/* The title stays pinned on the left while the phase cards arrive on the right, one after another. */
export function PhaseDeck() {
  return (
    <section className="section" id="phases" style={{ paddingTop: 0 }} aria-labelledby="phases-title">
      <div className="wrap deck-layout">
        <div className="deck__head">
          <MaskedTitle id="phases-title" lines={["Six phases.", <>An owner and a <em>checkpoint</em> each.</>]} />
          <p className="lead" data-reveal>
            Every phase has one owner, a short list of what we need from you, and a checkpoint that leaves a record.
          </p>
        </div>

        <ol className="deck" aria-label="Phases">
          {PHASES.map((p, i) => (
            <li key={p.n}>
              <article className={i % 2 === 0 ? "deck__card deck__card--blue" : "deck__card deck__card--paper"}>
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
