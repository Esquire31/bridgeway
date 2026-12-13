import type { Metadata } from "next";
import { EnquiryForm } from "@/components/site/EnquiryForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a conversation with Bridgeway. Four short steps: the standards in scope, your company, your readiness and deadline, and how to reach you.",
};

export default function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <h1 className="display h1">
            <span className="line"><span className="inner">Start with a</span></span>
            <span className="line"><span className="inner"><em>conversation.</em></span></span>
          </h1>
          <div className="page-hero__foot">
            <p className="lead" data-hero>
              Four short steps. Nothing here commits you to anything. We use your answers to understand the scope before we talk about the work.
            </p>
          </div>
        </div>
      </section>

      <section className="section--tight" style={{ paddingTop: 0 }} aria-label="Enquiry">
        <div className="wrap contact-grid">
          <EnquiryForm />
        </div>
      </section>
    </>
  );
}
