"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { reduceMotion } from "@/lib/gsap";

// One station per section of the home page, in page order. Clients is there only when the page shows it (no real quotes yet
// in production: see ClientsSection).
const SECTIONS = [
  { id: "top", label: "Start" },
  { id: "why", label: "About us" },
  { id: "phases", label: "Phases" },
  { id: "standards", label: "Standards" },
  { id: "evidence", label: "Evidence" },
  { id: "clients", label: "Clients" },
  { id: "faq", label: "Questions" },
  { id: "contact-cta", label: "Get in touch" },
];
/* A fixed scroll progress rail: the dot travels as the page scrolls, stations mark each section, and a station jumps to its section. */
export function SectionRail({ withClients }: { withClients: boolean }) {
  const sections = useMemo(() => SECTIONS.filter((s) => withClients || s.id !== "clients"), [withClients]);
  const LAST = sections.length - 1;
  const fillRef = useRef<HTMLSpanElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(0);
  const [away, setAway] = useState(false);
  // Over a full-width dark band ([data-tone="dark"]: the clients band) the rail drops its bone fade and draws in paper.
  const [onDark, setOnDark] = useState(false);

  // Step aside once the footer comes up, so the rail never sits over the footer's links and wordmark.
  useEffect(() => {
    const footer = document.querySelector(".footer");
    if (!footer) return;
    const io = new IntersectionObserver(([e]) => setAway(e.isIntersecting));
    io.observe(footer);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const tops = sections.map(({ id }) => {
        const el = document.getElementById(id);
        // A pinned section (Clients) sits fixed while pinned: measure the spacer that holds its place instead.
        const box = el?.parentElement?.classList.contains("pin-spacer") ? el.parentElement : el;
        return box ? box.getBoundingClientRect().top + window.scrollY : Infinity;
      });
      // A section counts as reached as soon as its top crosses the middle of the screen.
      const anchor = window.scrollY + window.innerHeight / 2;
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
      const line = window.innerHeight - 48; // about where the rail's line sits
      setOnDark([...document.querySelectorAll('[data-tone="dark"]')].some((el) => {
        const r = el.getBoundingClientRect();
        return r.top < line && r.bottom > line;
      }));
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
  }, [sections, LAST]);

  // A station puts its section's top at the top of the screen. Not scrollIntoView: that honours the anchor offsets that keep
  // skipped-to content clear of the header (scroll-padding, scroll-margin), and every section opens with its own space anyway,
  // except the closing band, whose title would land under the header.
  // A pinned section (Clients) is measured by the spacer that holds its place.
  const go = (id: string) => {
    const el = document.getElementById(id);
    const box = el?.parentElement?.classList.contains("pin-spacer") ? el.parentElement : el;
    if (!box) return;
    const clear = id === "contact-cta" ? 112 : 0; // html's scroll-padding
    window.scrollTo({ top: box.getBoundingClientRect().top + window.scrollY - clear, behavior: reduceMotion() ? "auto" : "smooth" });
  };

  return (
    <nav className={`rail${away ? " is-away" : ""}${onDark ? " is-on-dark" : ""}`} aria-label="Page sections" inert={away}>
      <div className="rail__track">
        <span className="rail__rail" />
        <span className="rail__fill" ref={fillRef} />
        {sections.map((s, i) => (
          <button
            type="button"
            key={s.id}
            className={`rail__station${i === 0 ? " is-first" : ""}${i === LAST ? " is-last" : ""}`}
            style={{ left: `${(i / LAST) * 100}%`, "--i": i } as React.CSSProperties}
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
