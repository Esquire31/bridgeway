import { ArrowIcon } from "./ArrowIcon";
import { TransitionLink } from "./TransitionLink";

/* The closing call to action used at the foot of every page. */
export function CtaBand({ id, title, label = "Start a conversation" }: { id?: string; title: React.ReactNode; label?: string }) {
  return (
    <div className="wrap">
      <div className="cta-band" data-fade-scale>
        <span className="cta-band__orb" aria-hidden="true" />
        <span className="cta-band__orb cta-band__orb--2" aria-hidden="true" />
        <div>
          <h2 className="display h2" id={id}>{title}</h2>
        </div>
        <TransitionLink className="btn btn--mag" href="/contact" magnetic>
          {label} <ArrowIcon />
        </TransitionLink>
      </div>
    </div>
  );
}
