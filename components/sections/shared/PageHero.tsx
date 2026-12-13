import type { ReactNode } from "react";
import { MaskedTitle } from "@/components/ui/MaskedTitle";

/* The opening block of every inner page: a masked h1 and, below it, the page's lead text. */
export function PageHero({ title, children }: { title: ReactNode[]; children: ReactNode }) {
  return (
    <section className="page-hero">
      <div className="wrap">
        <MaskedTitle as="h1" lines={title} />
        <div className="page-hero__foot">{children}</div>
      </div>
    </section>
  );
}
