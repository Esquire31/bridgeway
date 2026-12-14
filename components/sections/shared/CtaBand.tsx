import type { ReactNode } from "react";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { MaskedTitle } from "@/components/ui/MaskedTitle";

/* The closing call to action used at the foot of every page. */
export function CtaBand({ id, title, label = "Start a conversation" }: { id?: string; title: ReactNode[]; label?: string }) {
  return (
    <div className="wrap">
      <div className="cta-band" data-fade-scale>
        <div>
          <MaskedTitle id={id} lines={title} />
        </div>
        <TransitionLink className="btn btn--mag" href="/contact" magnetic>
          {label} <ArrowIcon />
        </TransitionLink>
      </div>
    </div>
  );
}
