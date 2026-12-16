import type { CSSProperties } from "react";
import { pad2 } from "@/lib/format";

/* A short list set like the home page's phases (phase-deck.css): the one-word title and lead pinned on the left while the items
   arrive on the right as ink and moss cards (PageMotion). Used on the company and standards pages. quiet: the cards rise in
   one after another instead of swinging in tilted, so a page plays the tilted entrance only once. */
export function CommitSection({
  id,
  word,
  lead,
  items,
  quiet,
}: {
  id: string;
  word: string;
  lead?: string;
  items: { title: string; text: string }[];
  quiet?: boolean;
}) {
  return (
    <section className="section deck-section" aria-labelledby={id}>
      <div className="deck-layout">
        <div className="deck__head">
          <div className="mega-title-wrap">
            <h2 className="mega-title" id={id} style={{ "--chars": word.length } as CSSProperties}>{word}</h2>
          </div>
          {lead && <p className="lead" data-reveal>{lead}</p>}
        </div>
        <ol className="deck" aria-label={word} data-stagger={quiet || undefined}>
          {items.map((c, i) => (
            <li key={c.title}>
              <article className={i % 2 === 0 ? "deck__card deck__card--ink" : "deck__card deck__card--moss"}>
                <div className="deck__top">
                  <span className="deck__num">{pad2(i + 1)}</span>
                  <h3>{c.title}</h3>
                </div>
                <div className="deck__body"><p>{c.text}</p></div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
