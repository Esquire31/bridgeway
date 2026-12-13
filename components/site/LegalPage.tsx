import type { ReactNode } from "react";

export type LegalSection = {
  title: string;
  body: (string | string[])[];
};

/* Shared layout for the privacy, terms and cookie pages. A string is a paragraph; an array is a list. */
export function LegalPage({
  title,
  intro,
  updated,
  sections,
  draft = false,
}: {
  title: string;
  intro: ReactNode;
  updated: string;
  sections: LegalSection[];
  draft?: boolean;
}) {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <h1 className="display h1">
            <span className="line"><span className="inner">{title}</span></span>
          </h1>
          <div className="page-hero__foot">
            <p className="lead" data-hero>{intro}</p>
          </div>
        </div>
      </section>

      <section className="section--tight" style={{ paddingTop: 0 }} aria-label={title}>
        <div className="wrap">
          <article className="legal">
            <div className="legal__meta">
              <p className="legal__updated">Last updated {updated}</p>
              {draft && <p className="legal__updated">Draft for review by counsel before launch.</p>}
            </div>
            {sections.map((s) => (
              <section key={s.title} className="legal__section">
                <h2>{s.title}</h2>
                {s.body.map((b, i) =>
                  Array.isArray(b) ? (
                    <ul key={i}>
                      {b.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : (
                    <p key={i}>{b}</p>
                  ),
                )}
              </section>
            ))}
          </article>
        </div>
      </section>
    </>
  );
}
