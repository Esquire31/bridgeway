import type { Metadata } from "next";
import { TransitionLink } from "@/components/site/TransitionLink";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="page-hero">
      <div className="wrap">
        <h1 className="display h1">
          <span className="line">
            <span className="inner">This page is</span>
          </span>
          <span className="line">
            <span className="inner">
              <em>not on the path.</em>
            </span>
          </span>
        </h1>
        <div className="page-hero__foot">
          <p className="lead">The link may be old, or the page may have moved. Start again from the home page.</p>
          <TransitionLink className="btn" href="/" label="Home">
            Back to the home page
          </TransitionLink>
        </div>
      </div>
    </section>
  );
}
