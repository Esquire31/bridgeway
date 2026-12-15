import { HeroBackdrop } from "@/components/effects/HeroBackdrop";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { MaskedTitle } from "@/components/ui/MaskedTitle";

/* The flagged word. Every hero variant uses it: the moss flag draws in behind it once the title has landed. */
export const VISIBLE = <em className="hero__mark">visible<span className="hero__mark-fill" aria-hidden="true" /></em>;

export function HeroActions() {
  return (
    <div className="hero__actions" data-hero>
      <TransitionLink className="btn" href="/contact">
        Start a conversation <ArrowIcon />
      </TransitionLink>
    </div>
  );
}

export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <HeroBackdrop />
      <div className="wrap hero__inner">
        <MaskedTitle
          as="h1"
          className="display hero__title"
          id="hero-title"
          lines={["Your certification,", <>on a {VISIBLE} path.</>]}
        />
        <HeroActions />
      </div>
      <div className="hero__scroll" data-hero aria-hidden="true"><span />Scroll the path</div>
    </section>
  );
}
