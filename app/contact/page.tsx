import type { Metadata } from "next";
import { EnquiryForm } from "@/components/forms/enquiry/EnquiryForm";
import { PageHero } from "@/components/sections/shared/PageHero";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a conversation with Bridgeway. Four short steps: the standards in scope, your company, your readiness and deadline, and how to reach you.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero word="Contact" title={["Start with a", <em>conversation.</em>]}>
        <p className="lead" data-hero>
          Four short steps. Nothing here commits you to anything. We use your answers to understand the scope before we talk about the work.
        </p>
      </PageHero>

      <section className="section--tight" style={{ paddingTop: 0 }} aria-label="Enquiry">
        <div className="wrap contact-grid">
          <EnquiryForm />
        </div>
      </section>
    </>
  );
}
