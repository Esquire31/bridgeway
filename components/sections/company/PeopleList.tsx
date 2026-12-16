import { MegaHead } from "@/components/sections/shared/MegaHead";
import { PEOPLE } from "@/content/company";
import { STANDARDS } from "@/content/standards";
import { pad2 } from "@/lib/format";

const shortCode = (id: string) => STANDARDS.find((s) => s.id === id)?.shortCode ?? id;
const initials = (name: string) => name.split(" ").map((w) => w[0]).join("");

/* The people who run each engagement, as the home page's standards rows (standards-stack.css), fanned down by PageMotion:
   name, the standards they lead, role and auditor qualifications, and an ink/moss tile with their initials. */
export function PeopleList() {
  return (
    <section className="std-fan" aria-labelledby="people-title">
      <MegaHead id="people-title" word="People">
        One lead consultant owns your engagement from gap assessment to the certification body audit, and is the person you call.
      </MegaHead>
      <ul className="std-fan__list" data-fan>
        {PEOPLE.map((p, i) => (
          <li className="std-fan__row" data-fan-row key={p.name}>
            <div className="std-fan__item">
              <span className="std-fan__nr">{pad2(i + 1)}</span>
              <h3 className="std-fan__name">{p.name}</h3>
              <span className="std-fan__tags">
                <span>Leads</span>
                <span>{p.leads.map(shortCode).join(", ")}</span>
              </span>
              <span className="std-fan__copy">
                <p className="std-fan__text">{p.role}</p>
                <span className="std-fan__label">Qualified as</span>
                <ul className="std-fan__facts">
                  {p.credentials.map((c) => <li key={c}>{c}</li>)}
                </ul>
              </span>
              <span className="std-fan__tile" aria-hidden="true">{initials(p.name)}</span>
            </div>
            <span className="std-fan__shade" data-fan-shade aria-hidden="true" />
          </li>
        ))}
      </ul>
    </section>
  );
}
