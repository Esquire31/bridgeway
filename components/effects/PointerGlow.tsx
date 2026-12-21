"use client";

import { useEffect, useRef } from "react";
import { gsap, reduceMotion } from "@/lib/gsap";

/* Soft light that follows the pointer across the whole site. Sits under the page content; fine pointers only. */
export function PointerGlow() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const glow = glowRef.current;
    if (!glow || reduceMotion() || !window.matchMedia("(pointer: fine)").matches) return;

    gsap.set(glow, { x: window.innerWidth / 2, y: window.innerHeight / 2, opacity: 0 });
    // A card stack's cards are opaque (each hides the one beneath), so they paint the same light themselves from these
    // (card-stack.css). Kept on the stacks only, so the rest of the page is not restyled on every move.
    const stacks = document.getElementsByClassName("card-stack") as HTMLCollectionOf<HTMLElement>;
    let shown = false;
    const paint = () => {
      if (!shown) return;
      for (const s of stacks) {
        s.style.setProperty("--glow-x", `${gsap.getProperty(glow, "x")}px`);
        s.style.setProperty("--glow-y", `${gsap.getProperty(glow, "y")}px`);
      }
    };
    const setX = gsap.quickTo(glow, "x", { duration: 1.1, ease: "power3.out", onUpdate: paint });
    const setY = gsap.quickTo(glow, "y", { duration: 1.1, ease: "power3.out", onUpdate: paint });
    const move = (e: PointerEvent) => {
      if (!shown) {
        shown = true;
        gsap.to(glow, { opacity: 1, duration: 0.6 });
      }
      setX(e.clientX);
      setY(e.clientY);
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", paint, { passive: true }); // a stack on a newly opened page gets the light before the pointer moves
    return () => { window.removeEventListener("pointermove", move); window.removeEventListener("scroll", paint); };
  }, []);

  return <div className="pointer-glow" ref={glowRef} aria-hidden="true" />;
}
