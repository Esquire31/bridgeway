import type { Metadata } from "next";
import { CtaBand } from "@/components/site/CtaBand";

export const metadata: Metadata = {
  title: "Services",
  description:
    "ISO gap assessment, management system build-out, internal audit, management review support, certification body audit support and surveillance support.",
};

const SERVICES = [
  { title: "ISO gap assessment", text: "We compare your current controls with each clause of the chosen standard and record every gap by priority and owner.", tags: ["Phase 01", "Gap register"] },
  { title: "Management system build-out", text: "We design the policies, procedures and records your management system needs, then help your team run them until they hold without us.", tags: ["Phase 02", "Phase 03", "Policies"] },
  { title: "Internal audit", text: "We audit the system the way a certification body will, so findings surface while there is still time to close them properly.", tags: ["Phase 04", "Findings log"] },
  { title: "Management review support", text: "We prepare the inputs and agenda for leadership review, take the minutes, and track the decisions the review creates.", tags: ["Phase 05", "Minutes"] },
  { title: "Certification body audit support", text: "We prepare the evidence file and your team for the certification body audit, and coordinate the follow-up questions that come after it.", tags: ["Phase 06", "Audit file"] },
  { title: "Surveillance support", text: "After certification, we keep the system current between the certification body's periodic audits, so the next visit is routine.", tags: ["After certification", "Ongoing"] },
];

const MoreIcon = () => (
  <span className="service-row__more" aria-hidden="true">
    <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M9 3v12M3 9h12" /></svg>
  </span>
);

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <h1 className="display h1">
            <span className="line"><span className="inner">Six services,</span></span>
            <span className="line"><span className="inner">one <em>path.</em></span></span>
          </h1>
          <div className="page-hero__foot">
            <p className="lead" data-hero>
              Support runs from gap assessment to the certification body audit. Start where you are; the remaining services follow the same phases, owners and checkpoints.
            </p>
            <p className="lead" data-hero style={{ justifySelf: "start" }}>
              Bridgeway prepares you for certification. Accredited certification bodies issue certificates.
            </p>
          </div>
        </div>
      </section>

      <section className="section--tight" style={{ paddingTop: 0 }} aria-label="Service list">
        <div className="wrap">
          <div className="service-list">
            {SERVICES.map((s, i) => (
              <article className="service-row" key={s.title}>
                <span className="service-row__num">{String(i + 1).padStart(2, "0")}</span>
                <h2>{s.title}</h2>
                <div className="service-row__body">
                  <p>{s.text}</p>
                  <ul className="service-row__tags">
                    {s.tags.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                </div>
                <MoreIcon />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }} aria-label="Start">
        <CtaBand
          title={
            <>
              <span className="line"><span className="inner">Begin with a</span></span>
              <span className="line"><span className="inner"><em>readiness</em> conversation.</span></span>
            </>
          }
        />
      </section>
    </>
  );
}
