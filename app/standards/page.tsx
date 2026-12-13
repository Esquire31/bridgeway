import type { Metadata } from "next";
import { CtaBand } from "@/components/site/CtaBand";
import { TransitionLink } from "@/components/site/TransitionLink";

export const metadata: Metadata = {
  title: "Standards",
  description:
    "The management system standards Bridgeway prepares organisations for: ISO 27001, 9001, 14001, 45001, 42001, 27701, 22301, 13485 and ISO/IEC 20000-1.",
};

const STANDARDS = [
  { code: "ISO/IEC 27001", title: "Information security", text: "Risk-based controls that protect information across people, processes and technology." },
  { code: "ISO 9001", title: "Quality management", text: "Consistent processes that meet customer and regulatory expectations, with improvement built in." },
  { code: "ISO 14001", title: "Environmental management", text: "Environmental aspects, legal obligations and continual improvement, managed on a clear cycle." },
  { code: "ISO 45001", title: "Occupational health and safety", text: "Hazard control and worker participation at the centre of the system." },
  { code: "ISO/IEC 42001", title: "AI management", text: "Governance for the responsible development and use of AI systems within an organisation." },
  { code: "ISO/IEC 27701", title: "Privacy information management", text: "Extends an information security system to cover the protection of personal data." },
  { code: "ISO 22301", title: "Business continuity", text: "Planning for how critical services keep running through disruption, and how they recover." },
  { code: "ISO 13485", title: "Medical device quality", text: "Quality system requirements for organisations that design, make or service medical devices." },
  { code: "ISO/IEC 20000-1", title: "IT service management", text: "Services run to agreed quality for the people and organisations that depend on them." },
];

export default function StandardsPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <h1 className="display h1">
            <span className="line"><span className="inner">Nine standards,</span></span>
            <span className="line"><span className="inner">one <em>sequence.</em></span></span>
          </h1>
          <div className="page-hero__foot">
            <p className="lead" data-hero>
              Bridgeway works across the management system standards below. Each has its own clauses and its own evidence needs. The path stays the same.
            </p>
            <p className="lead" data-hero style={{ justifySelf: "start" }}>
              Not sure which standard applies? Tell us who is asking for certification and by when. We help you scope it before anything is committed.
            </p>
          </div>
        </div>
      </section>

      <section className="section--tight" style={{ paddingTop: 0 }} aria-label="Standards list">
        <div className="wrap">
          <div className="std-list">
            {STANDARDS.map((s) => (
              <TransitionLink className="std-row" href="/contact" key={s.code}>
                <span className="std-row__code">{s.code}</span>
                <h2>{s.title}</h2>
                <p>{s.text}</p>
              </TransitionLink>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="scope-title">
        <div className="wrap commit-row">
          <div>
            <h2 className="display h2" id="scope-title">
              <span className="line"><span className="inner">Scope first,</span></span>
              <span className="line"><span className="inner"><em>price</em> second.</span></span>
            </h2>
          </div>
          <ul className="commit-list" data-stagger>
            <li><b>Who asks, and by when</b><span>Your customer, tender or regulator sets the standard and the deadline. We start there.</span></li>
            <li><b>What is in the boundary</b><span>Sites, business units and processes that the certificate will cover.</span></li>
            <li><b>What already exists</b><span>Policies, records and owners you already have. We build on them rather than replace them.</span></li>
          </ul>
        </div>
      </section>

      <section className="section--tight" style={{ paddingTop: 0 }} aria-label="Start">
        <CtaBand
          title={
            <>
              <span className="line"><span className="inner">Tell us the standard</span></span>
              <span className="line"><span className="inner">and the <em>deadline.</em></span></span>
            </>
          }
        />
      </section>
    </>
  );
}
