import type { CSSProperties, ReactNode } from "react";
import { MaskedTitle } from "@/components/ui/MaskedTitle";

/* The opening block of every inner page, in the home sections' language: the page's one-word title across the full width,
   then its sentence (set at the item-name size) and lead text on the content gutter. media: a picture that takes the right
   half, with the sentence and lead stacked beside it. under: a strip straight below the title, so always in the first screen. */
export function PageHero({ word, title, inline, media, under, children }: { word: string; title?: ReactNode[]; inline?: boolean; media?: ReactNode; under?: ReactNode; children: ReactNode }) {
  return (
    <section className={inline ? "page-hero page-hero--inline" : "page-hero"}>
      <div className="mega-title-wrap"><h1 className="mega-title" style={{ "--chars": word.length } as CSSProperties}>{word}</h1></div>
      {under}
      <div className={media ? "wrap page-hero__foot page-hero__foot--media" : "wrap page-hero__foot"}>
        {title && <MaskedTitle as="p" className="page-hero__title" lines={title} />}
        <div className="page-hero__copy">{children}</div>
        {media && <div className="page-hero__media" data-hero>{media}</div>}
      </div>
    </section>
  );
}
