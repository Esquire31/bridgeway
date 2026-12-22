"use client";

import { useId, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import type { Testimonial } from "@/content/testimonials";
import { gsap, ScrollTrigger, reduceMotion } from "@/lib/gsap";
import { pad2 } from "@/lib/format";

/* One quote at a time, picked by numbered tabs (the ARIA tabs pattern: arrow keys, Home and End move between them). Every panel
   sits in the same grid cell and only the selected one is visible, so switching crossfades in place and the height never
   jumps; hidden panels are inert and out of the accessibility tree. One quote needs no tabs.
   The band pins and the scroll steps through the quotes: on wide screens when it reaches the top, on upright phones and
   tablets once its heading has scrolled by and the tabs and quote sit whole below the header. Each quote holds a share of
   the pinned distance, and its tab's underline fills (--fill) across that share. A tab click or key jumps the scroll to that
   quote's share, which is invisible while pinned, so scroll and selection never disagree. Reduced motion, and
   screens too short to show a whole quote, keep plain tabs: a pinned quote must never be cut off. */
const HEADER = 93; // the fixed header's foot, and a little air

export function QuoteTabs({ items }: { items: Testimonial[] }) {
  const [active, setActive] = useState(0);
  const base = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const root = useRef<HTMLDivElement>(null);
  const pin = useRef<ScrollTrigger | null>(null);
  const n = items.length;

  // A layout effect, so leaving the page unpins (unwraps ScrollTrigger's pin spacer) before React removes the section: a
  // plain effect's cleanup runs after, and React's removeChild then finds the section inside the spacer and throws.
  useLayoutEffect(() => {
    const quotes = root.current;
    const band = quotes?.closest<HTMLElement>(".clients");
    if (!quotes || !band || n < 2 || reduceMotion()) return;
    const mm = gsap.matchMedia();
    mm.add({ wide: "(min-width: 901px)", upright: "(max-width: 900px) and (orientation: portrait)" }, ({ conditions }) => {
      const wide = Boolean(conditions?.wide);
      const spare = () => window.innerHeight - HEADER - quotes.offsetHeight;
      if (!wide && spare() < 0) return;
      // How far the band scrolls past the top before it pins: until the quotes are centred below the header, but never so
      // far that the band's foot leaves the screen's. From layout sizes, as the quotes' reveal still moves them.
      const past = () => {
        if (wide) return 0;
        const quotesTop = band.offsetHeight - parseFloat(getComputedStyle(band).paddingBottom) - quotes.offsetHeight;
        return Math.max(0, Math.min(band.offsetHeight - window.innerHeight, quotesTop - HEADER - spare() / 2));
      };
      pin.current = ScrollTrigger.create({
        trigger: band,
        start: () => `top+=${past()} top`,
        end: () => `+=${window.innerHeight * 0.6 * n}`,
        pin: true,
        refreshPriority: 1, // its spacer moves everything below, so it measures before the triggers there
        onUpdate: ({ progress }) => {
          const at = progress * n;
          setActive(Math.min(n - 1, Math.floor(at)));
          tabs.current.forEach((tab, i) => tab?.style.setProperty("--fill", String(Math.min(1, Math.max(0, at - i)))));
        },
      });
      ScrollTrigger.refresh();
      return () => {
        tabs.current.forEach((tab) => tab?.style.removeProperty("--fill"));
        pin.current = null;
      };
    });
    return () => mm.revert();
  }, [n]);

  const select = (i: number) => {
    const next = (i + n) % n;
    const st = pin.current;
    // While pinned, a third into the quote's share: the scroll then shows it, and the page itself does not move.
    if (st) window.scrollTo(0, st.start + ((next + 0.34) / n) * (st.end - st.start));
    setActive(next);
    tabs.current[next]?.focus();
  };
  const onKey = (e: KeyboardEvent) => {
    const moves: Record<string, number> = { ArrowRight: active + 1, ArrowDown: active + 1, ArrowLeft: active - 1, ArrowUp: active - 1, Home: 0, End: n - 1 };
    if (!(e.key in moves)) return;
    e.preventDefault();
    select(moves[e.key]);
  };

  return (
    <div className="quotes" ref={root} data-reveal>
      {items.length > 1 && (
        <div className="quotes__tabs" role="tablist" aria-label="Client quotes" onKeyDown={onKey}>
          {items.map((t, i) => (
            <button
              key={i}
              ref={(el) => { tabs.current[i] = el; }}
              type="button"
              role="tab"
              id={`${base}-tab${i}`}
              aria-selected={i === active}
              aria-controls={`${base}-panel${i}`}
              tabIndex={i === active ? 0 : -1}
              className="quotes__tab"
              onClick={() => select(i)}
            >
              <span className="quotes__tab-n">{pad2(i + 1)}</span>
              <span className="quotes__tab-name">{t.standard}</span>
            </button>
          ))}
        </div>
      )}
      <div className="quotes__stage">
        {items.map((t, i) => (
          <figure
            key={i}
            className="quote"
            role={items.length > 1 ? "tabpanel" : undefined}
            id={`${base}-panel${i}`}
            aria-labelledby={items.length > 1 ? `${base}-tab${i}` : undefined}
            data-active={i === active || undefined}
            inert={i !== active}
          >
            {t.placeholder && <span className="quote__flag">Placeholder</span>}
            <div className="quote__proof">
              <p className="quote__figure"><b>{t.figure.value}</b><span>{t.figure.label}</span></p>
              <p className="quote__tags"><span>{t.standard}</span><span>{t.result}</span></p>
            </div>
            <blockquote><p>{t.quote}</p></blockquote>
            <figcaption>
              <b>{t.name}</b>
              <span>{t.role}, {t.company}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
