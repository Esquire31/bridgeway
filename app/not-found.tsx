import type { Metadata } from "next";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { PageHero } from "@/components/sections/shared/PageHero";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { CurrentPath } from "@/components/ui/CurrentPath";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <PageHero word="404" title={["This page is", <em>not on the path.</em>]}>
      <p className="lead">
        Nothing lives at <CurrentPath />. The link may be old, or the page may have moved.
      </p>
      <div className="page-hero__actions">
        <TransitionLink className="btn" href="/" label="Home">
          Back to the home page <ArrowIcon />
        </TransitionLink>
        <TransitionLink className="btn btn--ghost" href="/contact">
          Tell us what you were looking for
        </TransitionLink>
      </div>
    </PageHero>
  );
}
