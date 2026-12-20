"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, reduceMotion } from "@/lib/gsap";

// Smooth wheel and trackpad scrolling, driven by GSAP's ticker so ScrollTrigger stays in step with it.
// Off under reduced motion, where the browser's own scrolling is kept.
export function SmoothScroll() {
  useEffect(() => {
    if (reduceMotion()) return;

    // Slowed a touch: each wheel notch moves 80% of the browser's step, and the page eases in a little longer (lerp 0.08, from
    // Lenis's 0.1; with lerp set, Lenis ignores duration for the wheel). Touch scrolling stays native.
    const lenis = new Lenis({ smoothWheel: true, wheelMultiplier: 0.8, lerp: 0.08 });
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      // The mobile menu locks the page by setting body overflow to hidden; pause smoothing while it is open.
      if (document.body.style.overflow === "hidden") lenis.stop();
      else lenis.start();
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return null;
}
