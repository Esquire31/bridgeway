import type { ReactNode } from "react";
import { MaskedTitle } from "@/components/ui/MaskedTitle";

/* The opening block of every inner page, in the home sections' language: the page's one-word title across the full width,
   then its sentence (set at the item-name size) and lead text on the content gutter. */
export function PageHero({ word, title, inline, children }: { word: string; title?: ReactNode[]; inline?: boolean; children: ReactNode }) {
  return (
    <section className={inline ? "page-hero page-hero--inline" : "page-hero"}>
      <div className="mega-title-wrap"><h1 className="mega-title">{word}</h1></div>
      <div className="wrap page-hero__foot">
        {title && <MaskedTitle as="p" className="page-hero__title" lines={title} />}
        <div className="page-hero__copy">{children}</div>
      </div>
    </section>
  );
}
