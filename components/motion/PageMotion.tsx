"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger, reduceMotion } from "@/lib/gsap";
import { roadPath, stopY } from "@/lib/road";

const ENTER = 0.75; // seconds: as the curtain's second panel clears the top (TransitionProvider)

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
        gsap.fromTo(el, { opacity: 0, scale: 0.94 }, {
          opacity: 1, scale: 1, duration: 1.6, ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 86%", once: true },
        });
      });

      // "About us": while the statement holds still (statement.css), each letter turns full accent, then ink straight after,
      // so a band about twelve letters wide (six rising, six settling) runs through the text, as in the reference. The fill
      // starts while the block is still rising into place ("top 40%": the first lines are on screen), so the text never
      // sits faded and still. The short empty tween is a beat on the finished text before it scrolls on. Lenis already
      // smooths the scroll, so the scrub lag stays small to keep the fill tied to the wheel.
      const track = document.querySelector<HTMLElement>(".why__track");
      if (track) {
        const chars = track.querySelectorAll(".ch");
        gsap.timeline({
          defaults: { ease: "sine.inOut", duration: 1 },
          scrollTrigger: { trigger: track, start: "top 40%", end: "bottom bottom", scrub: 0.3 },
        })
          .to(chars, { "--a": 1, stagger: 0.17 }, 0)
          .to(chars, { "--k": 1, stagger: 0.17 }, 1)
          .to({}, { duration: 1.5 });
      }

      // Bands: as the section after a band comes up, the band's stepped foot (BandSteps) slides away to the right, bottom
      // strip first, so the colour steps back and hands the page over. The section after a pinned band (Clients) follows
      // its pin spacer, whichever exists yet. --bh lines each strip's contours up with the band's.
      gsap.utils.toArray<HTMLElement>(".band").forEach((band) => {
        const steps = band.querySelectorAll<HTMLElement>(".band__step");
        const next = (band.parentElement?.classList.contains("pin-spacer") ? band.parentElement : band).nextElementSibling;
        if (!steps.length || !next) return;
        const fit = () => band.style.setProperty("--bh", `${band.offsetHeight}px`);
        fit();
        gsap.fromTo(steps, { "--cut": 0 }, {
          "--cut": 1, ease: "power2.inOut", stagger: { each: 0.22, from: "end" },
          scrollTrigger: { trigger: next, start: "top 90%", end: "top -5%", scrub: 1.2, onRefresh: fit },
        });
      });

      // Process deck: each card comes up from the bottom right, tilted, and settles square as it reaches its place.
      // Offsets and tilt follow the reference site; the tilt alternates direction card by card. Re-measured on resize.
      const deckMm = gsap.matchMedia();
      deckMm.add({ wide: "(min-width: 901px)", narrow: "(max-width: 900px)" }, (context) => {
        const wide = Boolean(context.conditions?.wide);
        const dx = wide ? 90 : 36;
        const dy = wide ? 180 : 110;
        // Quiet decks ([data-stagger], CommitSection) rise in with the other staggered lists instead.
        gsap.utils.toArray<HTMLElement>(".deck:not([data-stagger]) .deck__card").forEach((card, i) => {
          gsap.fromTo(card, { x: dx, y: dy, rotation: i % 2 ? 12 : -12, transformOrigin: "50% 10%" }, {
            x: 0, y: 0, rotation: 0, ease: "none",
            scrollTrigger: { trigger: card, start: "top 100%", end: "top 40%", scrub: 0.8 },
          });
        });
      });
      disposers.push(() => deckMm.revert());

      // Stacking cards ([data-deck]: CardStack on the standards and services pages): each card sticks at the top (card-stack.css) and the next slides up over
      // it, after Qwerio's services list. The covered card dims and lifts by an eighth of the screen as the next one arrives.
      // Positions come from the cards' heights, not from the cards themselves, which move while stuck. A card taller than the
      // screen sticks higher, by its overflow, so its bottom is seen before it is covered.
      gsap.utils.toArray<HTMLElement>("[data-deck]").forEach((deck) => {
        const cards = gsap.utils.toArray<HTMLElement>(":scope > li", deck);
        const fit = () => cards.forEach((c) => { c.style.top = `${Math.min(0, window.innerHeight - c.offsetHeight)}px`; });
        const at = (i: number) => cards.slice(0, i).reduce((sum, c) => sum + c.offsetHeight, 0); // card i's top within the deck
        // The index's dot (CardStack's rail) counts how far each card has slid up over the one before: 2.4 is two cards in and
        // the third most of the way, so the dot sits 40% of the way from the third name to the fourth. The nearest name is lit.
        const rail = deck.parentElement!.querySelector<HTMLElement>(".card-stack__rail")!;
        const names = gsap.utils.toArray<HTMLElement>("[data-deck-index] > li", rail);
        const dot = rail.querySelector<HTMLElement>("[data-deck-dot]")!;
        let deckY = 0, tops: number[] = [], lit = 0;
        const measure = () => {
          deckY = deck.getBoundingClientRect().top + window.scrollY;
          tops = cards.map((_, i) => at(i));
        };
        const place = () => {
          const s = window.scrollY - deckY, vh = window.innerHeight;
          const f = tops.slice(1).reduce((sum, t) => sum + gsap.utils.clamp(0, 1, (s - t + vh) / vh), 0);
          const lo = Math.floor(f), hi = Math.min(lo + 1, names.length - 1);
          const centres = names.map((n) => n.parentElement!.offsetTop + n.offsetTop + n.offsetHeight / 2); // read here: the font may load late
          dot.style.transform = `translateY(${centres[lo] + (centres[hi] - centres[lo]) * (f - lo)}px)`;
          if (Math.round(f) !== lit) { names[lit].classList.remove("is-current"); lit = Math.round(f); names[lit].classList.add("is-current"); }
        };
        ScrollTrigger.create({ trigger: deck, start: "top bottom", end: "bottom top", onUpdate: place, onRefresh: () => { measure(); place(); } });
        fit();
        // A stuck card counts as on screen even while later cards cover it, so the browser will not scroll to a link in it:
        // focus there brings the page back to where that card is uncovered.
        const reveal = (e: FocusEvent) => {
          const i = cards.findIndex((c) => c.contains(e.target as Node));
          const y = deck.getBoundingClientRect().top + window.scrollY + at(i);
          if (i >= 0 && window.scrollY > y + 1) window.scrollTo({ top: y });
        };
        deck.addEventListener("focusin", reveal);
        ScrollTrigger.addEventListener("refreshInit", fit);
        disposers.push(() => { ScrollTrigger.removeEventListener("refreshInit", fit); deck.removeEventListener("focusin", reveal); });
        cards.slice(0, -1).forEach((card, i) => {
          gsap.to(card.querySelector("[data-deck-inner]"), {
            opacity: 0.25, y: () => -window.innerHeight / 8, ease: "none",
            scrollTrigger: { trigger: deck, start: () => `top+=${at(i + 1)} bottom`, end: () => `top+=${at(i + 1)} top`, scrub: true, invalidateOnRefresh: true },
          });
        });
      });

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

      // Phase road (standards pages): the road is redrawn at the map's real pixel size (a stretched SVG dashes unevenly), then
      // the moss paint runs down it as you scroll, its tip near two-thirds down the screen. When the paint first gets level with
      // a stop, its flag goes up and its card rises in (phase-road.css); like every reveal on the site, they then stay.
      gsap.utils.toArray<HTMLElement>(".phase-road").forEach((road) => {
        const map = road.querySelector("svg");
        const paint = road.querySelector<SVGPathElement>(".phase-road__paint");
        if (!map || !paint) return;
        const stops = gsap.utils.toArray<HTMLElement>(".phase-road__stop", road);
        let length = 0;
        let sy = 1;
        const fit = () => {
          const { width, height } = map.getBoundingClientRect();
          sy = height / (100 * stops.length);
          map.setAttribute("viewBox", `0 0 ${width} ${height}`);
          const d = roadPath(stops.length, width / 100, sy);
          map.querySelectorAll("path").forEach((path) => path.setAttribute("d", d));
          length = paint.getTotalLength();
        };
        fit();
        gsap.fromTo(paint, { strokeDashoffset: 1 }, {
          strokeDashoffset: 0, ease: "none", autoRound: false, // the dash runs 1 → 0 (pathLength 1): whole pixels would snap it
          // The road ends at the last stop, half a row above the list's bottom, so the paint ends there too.
          scrollTrigger: { trigger: road, start: "top 65%", end: () => `bottom-=${road.offsetHeight / (2 * stops.length)} 65%`, scrub: 0.6, onRefresh: fit },
          onUpdate() {
            const y = paint.getPointAtLength(this.progress() * length).y;
            stops.forEach((stop, i) => { if (y >= stopY(i) * sy - 1) stop.classList.add("is-reached"); });
          },
        });
      });

      // Service pages: the line runs along the path to this service's stop at a steady pace, then the flag goes up and opens
      // (service-page.css). It is always in the first screen, so it only waits for the curtain.
      const path = document.querySelector<HTMLElement>(".service-path ol");
      if (path) {
        const at = Number(path.style.getPropertyValue("--at"));
        gsap.timeline({ delay: ENTER + 0.3 })
          .fromTo(path, { "--drawn": 0 }, { "--drawn": 1, duration: 0.5 + at * 0.2, ease: "power2.inOut" })
          .fromTo(path, { "--pole": 0 }, { "--pole": 1, duration: 0.4, ease: "power3.out" }, "-=0.1")
          .fromTo(path, { "--cloth": 0 }, { "--cloth": 1, duration: 0.6, ease: "expo.out" }, "-=0.15");
      }

      // One-word section titles roll up once: the text-shadow copy, one line above, scrolls out as the word scrolls in.
      gsap.utils.toArray<HTMLElement>(".mega-title").forEach((title) => {
        gsap.from(title, { yPercent: 100, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: title.parentElement, start: "top 85%", once: true } });
      });

      // FAQ, as a chat: the question bubbles pop up from their tail corners one after another, then Bridgeway types the
      // first reply (faq.css: .is-typing holds it back, .is-typing-dots shows the dots, removing both lets it arrive).
      const faq = document.querySelector<HTMLElement>(".faq");
      if (faq) {
        faq.classList.add("is-typing");
        const done = () => faq.classList.remove("is-typing", "is-typing-dots");
        disposers.push(done);
        const chat = gsap.timeline({ scrollTrigger: { trigger: faq, start: "top 78%", once: true } })
          .fromTo(faq.querySelectorAll(".faq__q"), { opacity: 0, y: 34, scale: 0.9, transformOrigin: "0% 100%" }, {
            opacity: 1, y: 0, scale: 1, duration: 1, stagger: 0.07, ease: "expo.out", clearProps: "transform,opacity",
          })
          .call(() => faq.classList.add("is-typing-dots"), [], 0.45)
          .call(done, [], 1.5);
        const asker = faq.querySelector(".is-open .faq__q-wrap .faq__avatar");
        if (asker) chat.fromTo(asker, { scale: 0 }, { scale: 1, duration: 0.8, ease: "back.out(2)", clearProps: "transform" }, 0.1);
      }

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

