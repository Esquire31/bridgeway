import { HeroBackdrop } from "@/components/effects/HeroBackdrop";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { MaskedTitle } from "@/components/ui/MaskedTitle";
import { PHASES } from "@/content/phases";
import { STANDARDS } from "@/content/standards";

/* The flagged word: the moss band draws in behind it once the title has landed. */
const VISIBLE = <em className="hero__mark">visible<span className="hero__mark-fill" aria-hidden="true" /></em>;

/* The six phases as survey flags along a straight measured baseline that runs into "path.". The line is drawn in a 1440×220
   box, from x -40 to 1440; a dotted plan line shows the whole way, the solid line keeps surveying along it, and each station
   pings as the line reaches it (--f: its share of the way). Decorative: the labels repeat PHASES, which the phases section
   sets out in full. */
const BASELINE = "M-40 64H1440";

function RouteFigure() {
  return (
    <figure className="hero__route" data-hero aria-hidden="true">
      <svg viewBox="0 0 1440 220" preserveAspectRatio="none">
        <path className="hero__route-plan" d={BASELINE} />
        <path className="hero__route-line" d={BASELINE} pathLength={1} />
      </svg>
      <ol>
        {PHASES.map((p, i) => {
          const x = 120 + i * 240;
          return (
            <li key={p.n} style={{ left: `${(x / 1440) * 100}%`, "--i": i, "--f": ((x + 40) / 1480).toFixed(3) } as React.CSSProperties}>
              <span className="hero__flag" />
              <span className="hero__station"><b>{p.n.slice(-2)}</b> {p.title}</span>
            </li>
          );
        })}
      </ol>
    </figure>
  );
}

/* Line 1, "visible" on a full-width moss band, then "path." on the right with the route running into it. */
export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <HeroBackdrop />
      <div className="wrap hero__inner">
        <div className="hero__headline">
          <MaskedTitle as="h1" className="display hero__title" id="hero-title" lines={["Your certification, on a", VISIBLE, "path."]} />
          <RouteFigure />
        </div>
        <div className="hero__actions" data-hero>
          <p className="lead hero__lead">
            We prepare your company for ISO 27001, ISO 9001 and {STANDARDS.length - 2} more standards, from gap assessment to the certification body audit.
          </p>
          <TransitionLink className="btn" href="/contact">
            Start a conversation <ArrowIcon />
          </TransitionLink>
        </div>
      </div>
    </section>
  );
}
