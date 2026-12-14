"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, reduceMotion } from "@/lib/gsap";

// Smooth wheel and trackpad scrolling, driven by GSAP's ticker so ScrollTrigger stays in step with it.
// Off under reduced motion, where the browser's own scrolling is kept.
export function SmoothScroll() {
  useEffect(() => {
    if (reduceMotion()) return;

    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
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
