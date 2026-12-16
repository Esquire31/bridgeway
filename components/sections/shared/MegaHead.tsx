import type { ReactNode } from "react";

/* A section's head in the home page's language (the standards stack): its one-word title across the full width, its lead under
   it on the same edge. PageMotion rolls the word up and reveals the lead. */
export function MegaHead({ id, word, children }: { id: string; word: string; children: ReactNode }) {
  return (
    <>
      <div className="mega-title-wrap"><h2 className="mega-title" id={id}>{word}</h2></div>
      <p className="lead mega-head__lead" data-reveal>{children}</p>
    </>
  );
}
