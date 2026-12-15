import { useEffect, useRef } from "react";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { REPLY } from "@/content/enquiry";

/* Shown in place of the form once the enquiry has been sent: what happens next, who replies and when, and what was sent.
   The heading takes focus and the card scrolls into view, so the confirmation is the first thing seen and heard. */
export function EnquiryDone({ summary }: { summary: [string, string][] }) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    heading.current?.closest(".form-card")?.scrollIntoView({ block: "start" });
    heading.current?.focus({ preventScroll: true });
  }, []);

  return (
    <div className="form-card" id="enquiry">
      <div className="form-done is-active">
        <div className="check" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </div>
        <h2 className="display form-done__title" tabIndex={-1} ref={heading}>
          Thank you. <em>Your path</em> starts here.
        </h2>
        <ol className="form-done__next">
          <li><b>Within {REPLY.within}</b><span>A lead consultant replies from {REPLY.from} to set up a first call.</span></li>
          <li><b>A first call</b><span>We confirm the scope, who is asking and by when, and what already exists.</span></li>
          <li><b>Then a written proposal</b><span>The phases, the owners on both sides, the first checkpoint and a price.</span></li>
        </ol>
        <dl className="form-done__sent">
          {summary.map(([k, v]) => (
            <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>
        <TransitionLink className="text-link" href="/services">
          See what each phase delivers <ArrowIcon className="text-link__arrow" />
        </TransitionLink>
      </div>
    </div>
  );
}
