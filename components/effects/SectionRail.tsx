"use client";

import { useEffect, useRef, useState } from "react";
import { reduceMotion } from "@/lib/gsap";

// One station per section of the home page, in page order.
const SECTIONS = [
  { id: "top", label: "Start" },
  { id: "why", label: "Why it matters" },
  { id: "phases", label: "Six phases" },
  { id: "standards", label: "Nine standards" },
  { id: "evidence", label: "Evidence" },
  { id: "contact-cta", label: "Get in touch" },
];
const LAST = SECTIONS.length - 1;
const HEADER_LINE = 72; // matches scroll-margin-top on sections

/* A fixed scroll progress rail: the dot travels as the page scrolls, stations mark each section, and a station jumps to its section. */
export function SectionRail() {
  const fillRef = useRef<HTMLSpanElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const tops = SECTIONS.map(({ id }) => {
        const el = document.getElementById(id);
        return el ? el.getBoundingClientRect().top + window.scrollY : Infinity;
      });
      // A section counts as reached once its top passes the header line, where a station click lands it.
      const anchor = window.scrollY + HEADER_LINE;
      let i = 0;
      tops.forEach((top, k) => { if (top <= anchor) i = k; });
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      let frac = 0;
      if (atBottom) {
        i = LAST;
        frac = 1;
      } else if (i < LAST && tops[i + 1] > tops[i]) {
        frac = Math.min(1, Math.max(0, (anchor - tops[i]) / (tops[i + 1] - tops[i])));
      }
      const pos = (i + frac) / LAST;
      if (fillRef.current) fillRef.current.style.transform = `scaleX(${pos})`;
      if (dotRef.current) dotRef.current.style.left = `${pos * 100}%`;
      setActive((prev) => (prev === i ? prev : i));
    };
    const request = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      cancelAnimationFrame(frame);
    };
  }, []);

  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion() ? "auto" : "smooth", block: "start" });
  };

  return (
    <nav className="rail" aria-label="Page sections">
      <div className="rail__track">
        <span className="rail__rail" />
        <span className="rail__fill" ref={fillRef} />
        {SECTIONS.map((s, i) => (
          <button
            type="button"
            key={s.id}
            className={`rail__station${i === 0 ? " is-first" : ""}${i === LAST ? " is-last" : ""}`}
            style={{ left: `${(i / LAST) * 100}%` }}
            aria-label={`Go to ${s.label}`}
            aria-current={active === i ? "location" : undefined}
            onClick={() => go(s.id)}
          >
            <span className="rail__label" aria-hidden="true">{s.label}</span>
          </button>
        ))}
        <span className="rail__dot" ref={dotRef} />
      </div>
    </nav>
  );
}
