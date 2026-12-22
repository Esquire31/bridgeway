import type { CSSProperties } from "react";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { SERVICES } from "@/content/services";
import { pad2 } from "@/lib/format";

/* The six services as stations on the hero's measured line, this page's one flagged in the accent. It shows where the service
   sits on the path and links to the others; phones show the phase numbers only. service-page.css draws the line up to the flag, then raises it (--at: its index). */
export function ServicePath({ current }: { current: string }) {
  return (
    <nav className="wrap service-path" aria-label="Services, in order">
      <ol style={{ "--at": SERVICES.findIndex((s) => s.slug === current) } as CSSProperties}>
        {SERVICES.map((s) => (
          <li key={s.slug}>
            <TransitionLink href={`/services/${s.slug}`} label={s.word} aria-current={s.slug === current ? "page" : undefined}>
              <span className="service-path__phase">
                {s.phases[0] === 0 ? "After" : <><span className="service-path__word">Phase </span>{s.phases.map(pad2).join("–")}</>}
              </span>
              <span className="service-path__name">{s.word}</span>
            </TransitionLink>
          </li>
        ))}
      </ol>
    </nav>
  );
}

/* The way on, at the foot of a service's page: the next stop on the path. The last service leads back to the full list. */
export function NextService({ current }: { current: string }) {
  const next = SERVICES[SERVICES.findIndex((s) => s.slug === current) + 1];
  return (
    <nav className="wrap service-next" aria-label="Next service">
      <TransitionLink href={next ? `/services/${next.slug}` : "/services"} label={next?.word}>
        <span className="service-next__label">{!next ? "End of the path" : next.phases[0] === 0 ? "Next: after certification" : `Next: Phase ${next.phases.map(pad2).join("–")}`}</span>
        <span className="service-next__name">{next ? next.word : "All services"} <ArrowIcon className="service-next__arrow" /></span>
      </TransitionLink>
    </nav>
  );
}
