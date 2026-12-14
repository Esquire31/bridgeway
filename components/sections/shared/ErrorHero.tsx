"use client";

import { useEffect } from "react";
import { PageHero } from "@/components/sections/shared/PageHero";
import { ArrowIcon } from "@/components/ui/ArrowIcon";

/* What app/error.tsx and app/global-error.tsx show. The home link is a plain <a>: a full load clears whatever broke,
   and global-error renders outside the TransitionProvider that TransitionLink needs. */
export function ErrorHero({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  // Server errors carry a digest that matches the server log; the message itself is hidden in production.
  const digest = error instanceof Error && "digest" in error && error.digest ? String(error.digest) : null;

  return (
    <PageHero word="Error" title={["Something broke", <em>on our side.</em>]}>
      <title>Something went wrong | Bridgeway</title>
      <p className="lead">
        The page did not load. It was not something you did. Try again, and if it keeps happening, write to us.
      </p>
      <div className="page-hero__actions">
        <button type="button" className="btn" onClick={retry}>
          Try again <ArrowIcon />
        </button>
        <a className="btn btn--ghost" href="/">Back to the home page</a>
      </div>
      {digest && (
        <p className="page-hero__ref">
          Reference <code>{digest}</code>. Quote it when you write to us.
        </p>
      )}
    </PageHero>
  );
}
