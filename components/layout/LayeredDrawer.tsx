"use client";

import { useEffect, useRef, type RefObject } from "react";
import { gsap, reduceMotion } from "@/lib/gsap";
import { NAV_LINKS, CONTACT_LINK, CONTACT_EMAIL, CONTACT_PHONE, PHONE_HREF } from "@/content/navigation";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { ArrowIcon } from "@/components/ui/ArrowIcon";

const LINKS = [{ href: "/", label: "Home" }, ...NAV_LINKS, CONTACT_LINK];

type Props = {
  open: boolean;
  pathname: string;
  onClose: () => void;
  /** The menu button: focus returns to it on close, and Tab cycles between it and the menu while open. */
  toggle: RefObject<HTMLButtonElement | null>;
};

/* A full-screen menu that drops in as three stacked layers: a back sheet, a middle sheet, then the panel with the links. */
export function LayeredDrawer({ open, pathname, onClose, toggle }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const back = useRef<HTMLDivElement>(null);
  const mid = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const timeline = useRef<gsap.core.Timeline | null>(null);
  const mounted = useRef(false);

  // Park the layers above the viewport before the first open.
  useEffect(() => {
    gsap.set([back.current, mid.current, panel.current], { yPercent: -100 });
  }, []);

  // Open and close: the layers slide in from the top, the links rise in one by one; closing reverses the order.
  useEffect(() => {
    const el = root.current;
    const sheets = [back.current, mid.current, panel.current];
    if (!el || !sheets.every(Boolean)) return;
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    timeline.current?.kill();

    if (reduceMotion()) {
      el.classList.toggle("is-open", open);
      gsap.set(sheets, { yPercent: 0 });
      return;
    }

    const labels = el.querySelectorAll(".drawer__label");
    const asides = el.querySelectorAll(".drawer__aside > *");

    if (open) {
      el.classList.add("is-open");
      timeline.current = gsap.timeline()
        .fromTo(back.current, { yPercent: -100 }, { yPercent: 0, duration: 0.8, ease: "expo.inOut" }, 0)
        .fromTo(mid.current, { yPercent: -100 }, { yPercent: 0, duration: 0.8, ease: "expo.inOut" }, 0.08)
        .fromTo(panel.current, { yPercent: -100 }, { yPercent: 0, duration: 0.9, ease: "expo.inOut" }, 0.16)
        .fromTo(labels, { yPercent: 110 }, { yPercent: 0, duration: 0.9, ease: "expo.out", stagger: 0.06 }, 0.7)
        .fromTo(asides, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.08, ease: "expo.out" }, 0.95);
    } else {
      timeline.current = gsap.timeline({ onComplete: () => el.classList.remove("is-open") })
        .to(labels, { yPercent: -110, duration: 0.4, ease: "expo.in", stagger: 0.02 }, 0)
        .to(panel.current, { yPercent: -100, duration: 0.7, ease: "expo.inOut" }, 0.25)
        .to(mid.current, { yPercent: -100, duration: 0.7, ease: "expo.inOut" }, 0.33)
        .to(back.current, { yPercent: -100, duration: 0.7, ease: "expo.inOut" }, 0.41);
    }
  }, [open]);

  // While open: focus starts on the first link, Escape closes, and Tab stays within the menu and its button. Everything
  // outside the header (the page, footer, skip link) is inert, so screen readers cannot wander behind the menu either; the
  // header stays, as it shows over the menu. On close, focus goes back to the menu button.
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  useEffect(() => {
    if (!open) return;
    const button = toggle.current;
    const behind = [...document.body.children].filter(
      (n): n is HTMLElement => n instanceof HTMLElement && !n.inert && !n.contains(root.current) && !n.contains(button),
    );
    behind.forEach((n) => (n.inert = true));
    const first = root.current?.querySelector<HTMLAnchorElement>("a");
    first?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeRef.current();
      if (e.key !== "Tab" || !root.current) return;
      const stops = [button, ...root.current.querySelectorAll<HTMLElement>("a, button")].filter(
        (n): n is HTMLElement => !!n && n.offsetParent !== null,
      );
      const i = stops.indexOf(document.activeElement as HTMLElement);
      const nextStop = stops[(i + (e.shiftKey ? -1 : 1) + stops.length) % stops.length];
      if (nextStop) {
        e.preventDefault();
        nextStop.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      behind.forEach((n) => (n.inert = false));
      button?.focus({ preventScroll: true });
    };
  }, [open, toggle]);

  return (
    <div className="drawer" id="site-menu" ref={root} inert={!open}>
      <div className="drawer__layer drawer__layer--back" ref={back} aria-hidden="true" />
      <div className="drawer__layer drawer__layer--mid" ref={mid} aria-hidden="true" />
      <div className="drawer__panel" ref={panel}>
        <nav className="drawer__nav" aria-label="Site">
          <ul className="drawer__items">
            {LINKS.map((l) => (
              <li className="drawer__item" key={l.href}>
                <TransitionLink
                  className="drawer__link"
                  href={l.href}
                  label={l.label}
                  aria-current={pathname === l.href ? "page" : undefined}
                  onClick={onClose}
                >
                  <span className="drawer__label">{l.label}</span>
                </TransitionLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="drawer__aside">
          <address className="drawer__contact">
            <a href={PHONE_HREF}>{CONTACT_PHONE}</a>
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </address>
          <TransitionLink className="btn btn--light" href="/contact" onClick={onClose}>
            Start a conversation <ArrowIcon />
          </TransitionLink>
        </div>
      </div>
    </div>
  );
}
