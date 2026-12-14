import type { Metadata } from "next";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { PageHero } from "@/components/sections/shared/PageHero";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <PageHero word="404" title={["This page is", <em>not on the path.</em>]}>
      <p className="lead">The link may be old, or the page may have moved. Start again from the home page.</p>
      <TransitionLink className="btn" href="/" label="Home">
        Back to the home page
      </TransitionLink>
    </PageHero>
  );
}
