"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger, reduceMotion } from "@/lib/gsap";

const ENTER = 1.05; // seconds: after the curtain has lifted

/* Runs the page's motion after each page is shown. Every tween is reverted or killed when the page changes. */
export function PageMotion() {
  const pathname = usePathname();

  useEffect(() => {
    if (reduceMotion()) {
      document.documentElement.classList.remove("js"); // releases every hidden-before-animate state
      return;
    }

    const disposers: Array<() => void> = [];
    const ctx = gsap.context(() => {
      const hero = document.querySelector<HTMLElement>(".hero");

      if (hero) {
        gsap.from(hero.querySelectorAll(".line > .inner"), {
          yPercent: 115, duration: 1.5, stagger: 0.13, ease: "expo.out", delay: ENTER,
        });
        gsap.fromTo(hero.querySelectorAll("[data-hero]"), { opacity: 0, y: 24 }, {
          opacity: 1, y: 0, duration: 1.1, stagger: 0.09, delay: ENTER + 0.6, ease: "expo.out",
        });
        // The one highlight in the hero: the flag behind "visible" draws in once the title has landed.
        const flag = hero.querySelector(".hero__mark-fill");
        if (flag) gsap.fromTo(flag, { scaleX: 0 }, { scaleX: 1, duration: 1.1, delay: ENTER + 0.9, ease: "expo.inOut" });
        // The survey backdrop: contours fade up behind the headline.
        gsap.fromTo(hero.querySelectorAll(".hero__contours path"), { opacity: 0 }, {
          opacity: 1, duration: 2.2, stagger: 0.08, delay: 0.2, ease: "power2.out",
        });
        // The progress rail: its line draws in, then the stations land one by one.
        gsap.fromTo(".rail__rail", { scaleX: 0 }, { scaleX: 1, duration: 1.8, delay: ENTER + 0.2, ease: "expo.inOut" });
        gsap.fromTo(".rail__station", { scale: 0 }, {
          scale: 1, duration: 0.7, stagger: 0.14, delay: ENTER + 0.5, ease: "back.out(2.4)", clearProps: "transform",
        });
      } else {
        const lines = document.querySelectorAll(".page-hero .line > .inner");
        if (lines.length) {
          gsap.from(lines, { yPercent: 115, duration: 1.4, stagger: 0.12, delay: ENTER });
          gsap.fromTo(document.querySelectorAll(".page-hero [data-hero]"), { opacity: 0, y: 24 }, {
            opacity: 1, y: 0, duration: 1.1, stagger: 0.09, delay: ENTER + 0.4, ease: "expo.out",
          });
        }
      }

      // Headings rise line by line as they enter.
      gsap.utils.toArray<HTMLElement>(".section .line > .inner").forEach((el) => {
        gsap.from(el, {
          yPercent: 115, duration: 1.4, ease: "expo.out",
          scrollTrigger: { trigger: el.parentElement, start: "top 90%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.fromTo(el, { opacity: 0, y: 46 }, {
          opacity: 1, y: 0, duration: 1.3, ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((group) => {
        gsap.fromTo(group.children, { opacity: 0, y: 60, rotate: 0.6 }, {
          opacity: 1, y: 0, rotate: 0, duration: 1.3, stagger: 0.12, ease: "expo.out",
          scrollTrigger: { trigger: group, start: "top 84%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-fade-scale]").forEach((el) => {
        gsap.fromTo(el, { opacity: 0, scale: 0.94, borderRadius: "60px" }, {
          opacity: 1, scale: 1, borderRadius: "40px", duration: 1.6, ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 86%", once: true },
        });
      });

      // Parallax: any element with data-speed drifts against the scroll.
      gsap.utils.toArray<HTMLElement>("[data-speed]").forEach((el) => {
        const s = parseFloat(el.dataset.speed ?? "1") || 1;
        gsap.fromTo(el, { yPercent: -12 * s }, {
          yPercent: 12 * s, ease: "none",
          scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
        });
      });

      // Statement: each word fades in as the reader scrolls past it.
      const statement = document.querySelector<HTMLElement>(".statement");
      if (statement) {
        gsap.to(statement.querySelectorAll(".sw"), {
          opacity: 1, stagger: { each: 0.12 }, ease: "none",
          scrollTrigger: { trigger: statement, start: "top 78%", end: "bottom 55%", scrub: true },
        });
      }

      // Process deck: each card comes up from the bottom right, tilted, and settles square as it reaches its place.
      // Offsets and tilt follow the reference site; the tilt alternates direction card by card. Re-measured on resize.
      const deckMm = gsap.matchMedia();
      deckMm.add({ wide: "(min-width: 901px)", narrow: "(max-width: 900px)" }, (context) => {
        const wide = Boolean(context.conditions?.wide);
        const dx = wide ? 90 : 36;
        const dy = wide ? 180 : 110;
        gsap.utils.toArray<HTMLElement>(".deck__card").forEach((card, i) => {
          gsap.fromTo(card, { x: dx, y: dy, rotation: i % 2 ? 12 : -12, transformOrigin: "50% 10%" }, {
            x: 0, y: 0, rotation: 0, ease: "none",
            scrollTrigger: { trigger: card, start: "top 100%", end: "top 40%", scrub: 0.8 },
          });
        });
      });
      disposers.push(() => deckMm.revert());

      // Fanned lists ([data-fan]), measured off the Graphic Hunters services list, which has four rows. Ours are cut into groups of
      // four and each group plays that motion as it arrives: its rows start stacked under the group's first row (lifted by their real
      // distance to it, so rows of different heights still line up; tilted −5° per step about the top-right corner, top shaded by the
      // row above) and one scrubbed timeline per group fans them down into place together: transforms on power1.out (quadratic),
      // shade on linear over the first 75%. Distances are re-measured on resize.
      const FAN = 4;
      gsap.utils.toArray<HTMLElement>("[data-fan]").forEach((list) => {
        const rows = gsap.utils.toArray<HTMLElement>("[data-fan-row]", list);
        rows.forEach((row, i) => gsap.set(row, { zIndex: rows.length - i }));
        for (let g = 0; g < rows.length; g += FAN) {
          const group = rows.slice(g, g + FAN);
          // Once a group is fully open nothing overlaps, so its rows can drop their opaque background (see standards-stack.css).
          const settle = (self: ScrollTrigger) => group.forEach((row) => row.toggleAttribute("data-fan-settled", self.progress === 1));
          const tl = gsap.timeline({ scrollTrigger: { trigger: group[0], start: "top 80%", end: "top 10%", scrub: true, invalidateOnRefresh: true, onUpdate: settle, onRefresh: settle } });
          group.forEach((row, j) => {
            if (j === 0) return;
            tl.fromTo(row, { y: () => group[0].offsetTop - row.offsetTop, rotation: -5 * j, transformOrigin: "100% 0%" }, { y: 0, rotation: 0, duration: 1, ease: "power1.out" }, 0);
            tl.fromTo(row.querySelector("[data-fan-shade]"), { opacity: 0.15 * j }, { opacity: 0, duration: 0.75, ease: "none" }, 0);
          });
        }
      });

      // One-word section titles roll up once: the text-shadow copy, one line above, scrolls out as the word scrolls in.
      gsap.utils.toArray<HTMLElement>(".mega-title").forEach((title) => {
        gsap.from(title, { yPercent: 100, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: title.parentElement, start: "top 85%", once: true } });
      });

      // Service rows slide in with their heading.
      gsap.utils.toArray<HTMLElement>(".service-row").forEach((row, i) => {
        gsap.fromTo(row.querySelector("h2"), { x: -40, opacity: 0 }, {
          x: 0, opacity: 1, duration: 1.2, delay: 0.05 * i, ease: "expo.out",
          scrollTrigger: { trigger: row, start: "top 88%", once: true },
        });
      });

      // CTA orbs grow while the band is on screen.
      gsap.utils.toArray<HTMLElement>(".cta-band__orb").forEach((orb) => {
        gsap.fromTo(orb, { scale: 0.8 }, {
          scale: 1, ease: "none",
          scrollTrigger: { trigger: orb.parentElement, start: "top bottom", end: "bottom top", scrub: 1 },
        });
      });

      // Footer: the wordmark fades in place, so the name never moves.
      const word = document.querySelector<HTMLElement>(".footer__word");
      if (word) {
        gsap.fromTo(word.querySelectorAll(".ch > span"), { opacity: 0 }, {
          opacity: 1, duration: 1.6, stagger: 0.04, ease: "power2.out",
          scrollTrigger: { trigger: word, start: "top 92%", once: true },
        });
      }
      if (document.querySelector(".footer__links")) {
        gsap.fromTo(".footer__links li", { opacity: 0, x: -40 }, {
          opacity: 1, x: 0, stagger: 0.09, duration: 1.1,
          scrollTrigger: { trigger: ".footer__links", start: "top 92%", once: true },
        });
      }
      gsap.utils.toArray<HTMLElement>(".footer [data-foot]").forEach((el, i) => {
        gsap.fromTo(el, { opacity: 0, y: 18 }, {
          opacity: 1, y: 0, duration: 1, delay: 0.1 * i,
          scrollTrigger: { trigger: ".footer", start: "top 80%", once: true },
        });
      });
    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);

    return () => {
      window.removeEventListener("load", refresh);
      disposers.forEach((d) => d());
      ctx.revert();
    };
  }, [pathname]);

  return null;
}

