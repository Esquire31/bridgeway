import { MegaHead } from "@/components/sections/shared/MegaHead";
import { PEOPLE } from "@/content/company";
import { STANDARDS } from "@/content/standards";

const shortCode = (id: string) => STANDARDS.find((s) => s.id === id)?.shortCode ?? id;
const initials = (name: string) => name.split(" ").map((w) => w[0]).join("");

/* The people who run each engagement, led by their portraits: name, role, the standards they lead and their auditor
   qualifications. Without a photo the frame holds their initials. */
export function PeopleList() {
  return (
    <section className="people" aria-labelledby="people-title">
      <MegaHead id="people-title" word="People">
        One lead consultant owns your engagement from gap assessment to the certification body audit, and is the person you call.
      </MegaHead>
      <ul className="people__list" data-stagger>
        {PEOPLE.map((p) => (
          <li className="person" key={p.name}>
            <div className="person__portrait" aria-hidden="true">
              {p.photo ? <img src={p.photo} alt="" loading="lazy" decoding="async" /> : initials(p.name)}
            </div>
            <div>
              <h3 className="person__name">{p.name}</h3>
              <p className="person__role">{p.role}</p>
              <dl className="person__facts">
                <dt>Leads</dt>
                <dd>{p.leads.map(shortCode).join(", ")}</dd>
                <dt>Qualified as</dt>
                {p.credentials.map((c) => <dd key={c}>{c}</dd>)}
              </dl>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
