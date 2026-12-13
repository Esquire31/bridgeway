import type { Metadata } from "next";
import { CtaBand } from "@/components/site/CtaBand";

export const metadata: Metadata = {
  title: "Company",
  description:
    "How Bridgeway works: the path is the product, evidence over claims, one clear next step, and an honest account of our role in certification.",
};

const VALUES = [
  { title: "Show the path", text: "Every service and every page explains the sequence of phases and what your team does at each one." },
  { title: "Evidence over claims", text: "We earn trust with specifics: phases, deliverables and owners. We do not rely on superlatives." },
  { title: "One clear next step", text: "Each page asks for one action: start a conversation. Pricing is quoted once we understand the scope." },
  { title: "Honest about our role", text: "We do not certify organisations. Accredited certification bodies issue certificates, and we say so plainly." },
];

export default function CompanyPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <h1 className="display h1">
            <span className="line"><span className="inner">A consultancy that</span></span>
            <span className="line"><span className="inner">shows its <em>work.</em></span></span>
          </h1>
          <div className="page-hero__foot">
            <p className="lead" data-hero>
              Certification is an evidence-building project with a visible path. Our job is to make that path clear, to name who owns each step, and to hand the system back in working order.
            </p>
          </div>
        </div>
      </section>

      <section className="section--tight" style={{ paddingTop: 0 }} aria-labelledby="values-title">
        <div className="wrap">
          <div className="section__head">
            <div>
              <h2 className="display h2" id="values-title">
                <span className="line"><span className="inner">Four things</span></span>
                <span className="line"><span className="inner">we <em>hold</em> ourselves to.</span></span>
              </h2>
            </div>
          </div>
          <div className="values" data-stagger>
            {VALUES.map((v, i) => (
              <article className="value" key={v.title}>
                <span className="mono">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{v.title}</h3>
                  <p style={{ marginTop: 16 }}>{v.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="how-title">
        <div className="wrap commit-row">
          <div>
            <h2 className="display h2" id="how-title">
              <span className="line"><span className="inner">Ownership</span></span>
              <span className="line"><span className="inner">stays <em>with you.</em></span></span>
            </h2>
            <p className="lead" data-reveal style={{ marginTop: 28 }}>
              The system only works if the people who run it understand it. We build it with your owners, so it keeps working after we step back.
            </p>
          </div>
          <ul className="commit-list" data-stagger>
            <li><b>Your people run the system</b><span>Owners are named at the start, and they run their processes with us before they run them alone.</span></li>
            <li><b>Scope before price</b><span>We agree what is in the boundary before we quote. Pricing is never published as a fixed figure.</span></li>
            <li><b>Plain reporting at each checkpoint</b><span>You see what was done, what is open and who owns it, every time a phase closes.</span></li>
          </ul>
        </div>
      </section>

      <section className="section--tight" style={{ paddingTop: 0 }} aria-label="Start">
        <CtaBand
          title={
            <>
              <span className="line"><span className="inner">Start with a</span></span>
              <span className="line"><span className="inner"><em>conversation.</em></span></span>
            </>
          }
        />
      </section>
    </>
  );
}
