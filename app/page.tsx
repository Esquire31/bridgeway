import type { Metadata } from "next";
import { ArrowIcon } from "@/components/site/ArrowIcon";
import { CtaBand } from "@/components/site/CtaBand";
import { HeroBackdrop } from "@/components/site/HeroBackdrop";
import { SectionRail } from "@/components/site/SectionRail";
import { TransitionLink } from "@/components/site/TransitionLink";
import { Words } from "@/components/site/Words";

export const metadata: Metadata = {
  title: { absolute: "Bridgeway | ISO certification preparation" },
  description:
    "Bridgeway prepares your company for ISO certification through a visible path: phases, named owners and checkpoints. Bridgeway does not certify; accredited certification bodies issue certificates.",
};

const MARQUEE = ["ISO 27001", "ISO 9001", "ISO 14001", "ISO 45001", "ISO 42001", "ISO 27701", "ISO 22301", "ISO 13485", "ISO/IEC 20000-1"];

const PHASES = [
  { n: "Phase 01", title: "Gap assessment", text: "We measure your current controls against each clause of the chosen standard and record every gap.", provide: "Current policies, process owners and system records.", checkpoint: "Gap register signed off by your sponsor." },
  { n: "Phase 02", title: "Scope and design", text: "We set the boundaries of the management system and draft the policies and structure it needs.", provide: "Business units, locations and risk appetite.", checkpoint: "Scope statement and policy set approved." },
  { n: "Phase 03", title: "Build-out", text: "We write the procedures, then run them alongside your owners until the records start to build on their own.", provide: "Named owners with time set aside to run their processes.", checkpoint: "First operating records in the system of record." },
  { n: "Phase 04", title: "Internal audit", text: "We test the system the way a certification body will, so findings surface while there is still time to close them.", provide: "Access to people and records for sampling.", checkpoint: "Findings logged, owned and closed or scheduled." },
  { n: "Phase 05", title: "Management review", text: "We prepare the inputs and the agenda, then record the decisions leadership makes about performance.", provide: "Leadership time and the performance data they need.", checkpoint: "Minuted review with decisions assigned to owners." },
  { n: "Phase 06", title: "Certification audit support", text: "We prepare the file and your team for the certification body audit and help with the questions that follow.", provide: "A named contact for the certification body.", checkpoint: "Audit-ready evidence file handed over." },
];

const STANDARDS = [
  { code: "ISO/IEC 27001", title: "Information security", text: "Risk-based controls for information across people, processes and technology." },
  { code: "ISO 9001", title: "Quality management", text: "Consistent processes that meet customer and regulatory expectations." },
  { code: "ISO 14001", title: "Environmental", text: "Environmental aspects, legal obligations and continual improvement." },
  { code: "ISO 45001", title: "Health and safety", text: "Hazard control and worker participation at the centre of the system." },
  { code: "ISO/IEC 42001", title: "AI management", text: "Governance for the responsible development and use of AI systems." },
  { code: "ISO/IEC 27701", title: "Privacy", text: "Extends an information security system to personal data protection." },
  { code: "ISO 22301", title: "Business continuity", text: "Keeping critical services running through disruption." },
  { code: "ISO 13485", title: "Medical devices", text: "Quality system requirements for designing and making medical devices." },
  { code: "ISO/IEC 20000-1", title: "IT service management", text: "Services run to agreed quality for the people who depend on them." },
];

const CHECKLIST = [
  { b: "Named owners", text: "Each procedure has a role that runs it and answers for it." },
  { b: "Dated records", text: "Every checkpoint leaves a record that someone can find and check." },
  { b: "Visible progress", text: "You always know which phase you are in and what comes next." },
];

const Arrow = () => (
  <span className="std-card__arrow" aria-hidden="true">
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
  </span>
);

export default function HomePage() {
  return (
    <>
      <section className="hero" id="top" aria-labelledby="hero-title">
        <HeroBackdrop />
        <div className="wrap hero__inner">
          <h1 className="display hero__title" id="hero-title">
            <span className="line"><span className="inner">Your certification,</span></span>
            <span className="line"><span className="inner">on a <em className="hero__mark">visible<span className="hero__mark-fill" aria-hidden="true" /></em> path.</span></span>
          </h1>
          <div className="hero__actions" data-hero>
            <TransitionLink className="btn btn--mag" href="/contact" magnetic>
              Start a conversation <ArrowIcon />
            </TransitionLink>
            <TransitionLink className="btn btn--ghost" href="/services">
              See the services
            </TransitionLink>
          </div>
          <p className="hero__note" data-hero>
            Bridgeway does not certify organisations. Accredited certification bodies issue certificates. We prepare you for their audit.
          </p>
        </div>
        <div className="hero__scroll" data-hero aria-hidden="true"><span />Scroll the path</div>
      </section>

      <div className="marquee" aria-label="Standards Bridgeway prepares organisations for">
        <div className="marquee__track">
          {MARQUEE.map((m) => (
            <span className="marquee__item" key={m}><i />{m}</span>
          ))}
          {MARQUEE.map((m) => (
            <span className="marquee__item" aria-hidden="true" key={m + "-copy"}><i />{m}</span>
          ))}
        </div>
      </div>

      <section className="section" id="why" aria-label="Why the path matters">
        <div className="wrap">
          <p className="statement" style={{ marginTop: 32 }}>
            <Words>Most certification projects stall at the handover, not at the audit. We run the work as a sequence you can see, so the </Words>
            <em><Words>evidence</Words></em>
            <Words> is built while the business keeps running.</Words>
          </p>
        </div>
      </section>

      <section className="section" id="phases" style={{ paddingTop: 0 }} aria-labelledby="phases-title">
        <div className="wrap deck-layout">
          <div className="deck__head">
            <h2 className="display h2" id="phases-title">
              <span className="line"><span className="inner">Six phases.</span></span>
              <span className="line"><span className="inner">An owner and a <em>checkpoint</em> each.</span></span>
            </h2>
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

      <section className="section" id="standards" aria-labelledby="standards-title">
        <div className="wrap">
          <div className="section__head">
            <div>
              <h2 className="display h2" id="standards-title">
                <span className="line"><span className="inner">Nine standards,</span></span>
                <span className="line"><span className="inner"><em>one</em> sequence.</span></span>
              </h2>
            </div>
            <p className="lead" data-reveal>
              Every standard follows the same path: assessment, design, build-out, internal audit, review and certification body support. Pick the standard your customer or regulator has asked for.
            </p>
          </div>

          <div className="standards" data-stagger>
            {STANDARDS.map((s) => (
              <TransitionLink className="std-card" href="/standards" key={s.code}>
                <span className="std-card__top"><span className="std-card__code">{s.code}</span><Arrow /></span>
                <span className="std-card__body"><h3>{s.title}</h3><p>{s.text}</p></span>
              </TransitionLink>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="evidence" aria-labelledby="evidence-title">
        <div className="wrap split">
          <div className="split__media" data-fade-scale>
            <span className="shape shape--1" data-speed="0.6" aria-hidden="true" />
            <span className="shape shape--2" data-speed="-0.5" aria-hidden="true" />
            <span className="shape shape--3" data-speed="0.9" aria-hidden="true" />
            <div className="paper-card" data-reveal>
              <div className="paper-card__row"><span>Owner</span><span>Named, by role</span></div>
              <div className="paper-card__row"><span>Procedure</span><span>Written and in use</span></div>
              <div className="paper-card__row"><span>Record</span><span>Dated, retained</span></div>
              <div className="paper-card__row"><span>Checkpoint</span><span>Signed off</span></div>
            </div>
          </div>
          <div>
            <h2 className="display h2" id="evidence-title">
              <span className="line"><span className="inner">Evidence, <em>not</em></span></span>
              <span className="line"><span className="inner">documents.</span></span>
            </h2>
            <p className="lead" data-reveal style={{ marginTop: 28 }}>
              A certification file is a trail of decisions, owners and records. We build that trail as the work happens, so the file is never reconstructed in a rush.
            </p>
            <ul className="checklist" data-stagger>
              {CHECKLIST.map((c, i) => (
                <li key={c.b}>
                  <span className="mono">{String(i + 1).padStart(2, "0")}</span>
                  <div><b>{c.b}</b><span>{c.text}</span></div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section--tight" id="contact-cta" aria-labelledby="cta-title">
        <CtaBand
          id="cta-title"
          title={
            <>
              <span className="line"><span className="inner">Tell us the standard</span></span>
              <span className="line"><span className="inner">and the <em>deadline.</em></span></span>
            </>
          }
        />
      </section>
      <SectionRail />
    </>
  );
}
