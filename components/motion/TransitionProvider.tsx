"use client";

import { createContext, useCallback, useContext, useEffect, useRef, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { gsap, reduceMotion } from "@/lib/gsap";

type Navigate = (href: string, label: string) => void;

const TransitionContext = createContext<Navigate>(() => {});

export function useNavigate() {
  return useContext(TransitionContext);
}

/* Page transition: a two-panel curtain covers the page on the way out and lifts on the way in. Kept to about a second each
   way, so clicking through several pages never feels like waiting. */
export function TransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const curtain = useRef<HTMLDivElement>(null);
  const panelA = useRef<HTMLDivElement>(null);
  const panelB = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLParagraphElement>(null);
  const sub = useRef<HTMLParagraphElement>(null);
  const busy = useRef(false);

  // Lift the curtain every time a page is shown after a link (on back and forward it is already up and this is unseen).
  // The first load lifts in CSS (page-transition.css); once that has run, the curtain is handed over here.
  useEffect(() => {
    const el = curtain.current;
    if (!el) return;
    if (reduceMotion()) {
      el.style.display = "none";
      return;
    }
    if (!el.classList.contains("is-ready")) {
      let live = true;
      Promise.allSettled(el.getAnimations({ subtree: true }).map((a) => a.finished)).then(() => {
        if (!live) return;
        el.style.display = "none";
        el.classList.add("is-ready");
      });
      return () => {
        live = false;
      };
    }
    const root = document.documentElement;
    root.classList.remove("intro"); // the first-load logo intro is over (also after back and forward)
    const covered = el.style.display !== "none"; // not after back and forward, where nothing hides the page
    const tl = gsap.timeline({ paused: true, defaults: { ease: "expo.inOut" } });
    tl.set([panelA.current, panelB.current], { yPercent: 0 })
      .to(label.current, { yPercent: -30, opacity: 0, duration: 0.45, ease: "power3.in" }, 0.1)
      .to(sub.current, { opacity: 0, duration: 0.25 }, 0.1)
      .to(panelB.current, { yPercent: -100, duration: 0.85 }, 0.2)
      .to(panelA.current, { yPercent: -100, duration: 0.95 }, 0.3)
      .set(el, { display: "none" });
    // Hold the curtain, and the page's opening behind it, for the opening photo: a second at most.
    const photo = document.querySelector<HTMLImageElement>('img[fetchpriority="high"]');
    const lift = () => {
      root.classList.remove("is-held");
      tl.play();
    };
    let limit: ReturnType<typeof setTimeout> | undefined;
    if (covered && photo && !photo.complete) {
      root.classList.add("is-held");
      photo.addEventListener("load", lift);
      photo.addEventListener("error", lift);
      limit = setTimeout(lift, 1000);
    } else lift();
    return () => {
      clearTimeout(limit);
      photo?.removeEventListener("load", lift);
      photo?.removeEventListener("error", lift);
      root.classList.remove("is-held");
      tl.kill();
    };
  }, [pathname]);

  const navigate = useCallback<Navigate>(
    (href, title) => {
      const el = curtain.current;
      if (busy.current || reduceMotion() || !el) {
        router.push(href);
        return;
      }
      busy.current = true;
      document.documentElement.classList.remove("intro", "is-waiting", "is-held"); // the curtain covers the header again
      if (label.current) label.current.textContent = title;
      el.style.display = "grid";
      gsap
        .timeline({
          onComplete: () => {
            busy.current = false;
            router.push(href);
          },
        })
        .fromTo(panelA.current, { yPercent: 100 }, { yPercent: 0, duration: 0.6, ease: "expo.inOut" })
        .fromTo(panelB.current, { yPercent: 100 }, { yPercent: 0, duration: 0.6, ease: "expo.inOut" }, "-=0.45")
        .fromTo(label.current, { yPercent: 40, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.5, ease: "expo.out" }, "-=0.3")
        .fromTo(sub.current, { opacity: 0 }, { opacity: 1, duration: 0.4 }, "-=0.35")
        .to({}, { duration: 0.1 });
    },
    [router],
  );

  return (
    <TransitionContext.Provider value={navigate}>
      <div className="pt" ref={curtain} aria-hidden="true">
        <div className="pt__panel pt__panel--a" ref={panelA} />
        <div className="pt__panel pt__panel--b" ref={panelB} />
        <p className="pt__label" ref={label}>
          Bridgeway
        </p>
        <p className="pt__sub" ref={sub}>
          Loading the path
        </p>
      </div>
      {children}
    </TransitionContext.Provider>
  );
}
