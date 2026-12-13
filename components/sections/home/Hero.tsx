import { HeroBackdrop } from "@/components/effects/HeroBackdrop";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { MaskedTitle } from "@/components/ui/MaskedTitle";

export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <HeroBackdrop />
      <div className="wrap hero__inner">
        <MaskedTitle
          as="h1"
          className="display hero__title"
          id="hero-title"
          lines={[
            "Your certification,",
            <>on a <em className="hero__mark">visible<span className="hero__mark-fill" aria-hidden="true" /></em> path.</>,
          ]}
        />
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
  );
}
