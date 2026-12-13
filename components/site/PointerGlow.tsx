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
    const setX = gsap.quickTo(glow, "x", { duration: 1.1, ease: "power3.out" });
    const setY = gsap.quickTo(glow, "y", { duration: 1.1, ease: "power3.out" });
    let shown = false;
    const move = (e: PointerEvent) => {
      if (!shown) {
        shown = true;
        gsap.to(glow, { opacity: 1, duration: 0.6 });
      }
      setX(e.clientX);
      setY(e.clientY);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return <div className="pointer-glow" ref={glowRef} aria-hidden="true" />;
}
