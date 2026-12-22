import type { ReactNode } from "react";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { MaskedTitle } from "@/components/ui/MaskedTitle";
import { CONTACT_EMAIL, CONTACT_PHONE, PHONE_HREF } from "@/content/navigation";

/* The closing call to action used at the foot of every page. */
export function CtaBand({
  id,
  title,
  label = "Start a conversation",
  href = "/contact",
}: { id?: string; title: ReactNode[]; label?: string; href?: string }) {
  return (
    <div className="wrap">
      <div className="cta-band" data-fade-scale>
        <div>
          <MaskedTitle id={id} lines={title} />
        </div>
        <div className="cta-band__act">
          <TransitionLink className="btn btn--light" href={href}>
            {label} <ArrowIcon />
          </TransitionLink>
          <p className="cta-band__reach">
            Or call <a href={PHONE_HREF}>{CONTACT_PHONE}</a>
            <br />
            or write to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </p>
        </div>
      </div>
    </div>
  );
}
