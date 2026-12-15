import { MaskedTitle } from "@/components/ui/MaskedTitle";
import { PEOPLE } from "@/content/company";
import { STANDARDS } from "@/content/standards";

const shortCode = (id: string) => STANDARDS.find((s) => s.id === id)?.shortCode ?? id;

/* The people who run each engagement: name, role, auditor qualifications and the standards they lead. */
export function PeopleList() {
  return (
    <section className="section" aria-labelledby="people-title">
      <div className="wrap">
        <div className="section__head">
          <MaskedTitle id="people-title" lines={["Who carries", <>the <em>path.</em></>]} />
          <p className="lead" data-reveal>
            One lead consultant owns your engagement from gap assessment to the certification body audit, and is the person you call.
          </p>
        </div>
        <ul className="people" data-stagger>
          {PEOPLE.map((p) => (
            <li className="person" key={p.name}>
              <h3 className="person__name">{p.name}</h3>
              <p className="person__role">{p.role}</p>
              <dl className="person__facts">
                <div><dt>Qualified as</dt>{p.credentials.map((c) => <dd key={c}>{c}</dd>)}</div>
                <div><dt>Leads</dt><dd>{p.leads.map(shortCode).join(", ")}</dd></div>
              </dl>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
