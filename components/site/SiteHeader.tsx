"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { gsap, reduceMotion } from "@/lib/gsap";
import { TransitionLink } from "./TransitionLink";

const LINKS = [
  { href: "/services", label: "Services" },
  { href: "/standards", label: "Standards" },
  { href: "/company", label: "Company" },
];

const CLOSED = "inset(0 0 100% 0 round 0 0 40px 40px)";
const OPEN = "inset(0 0 0% 0 round 0 0 0px 0px)";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const menu = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = header.current;
    if (!el) return;
    const onScroll = () => el.classList.toggle("is-scrolled", window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggle = (next: boolean) => {
    setOpen(next);
    const m = menu.current;
    if (!m || reduceMotion()) return;
    const links = m.querySelectorAll("a");
    gsap.killTweensOf([m, links]);
    if (next) {
      gsap.fromTo(m, { clipPath: CLOSED }, { clipPath: OPEN, duration: 0.9, ease: "expo.inOut" });
      gsap.fromTo(links, { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, stagger: 0.08, delay: 0.35, duration: 0.9 });
    } else {
      gsap.to(m, { clipPath: CLOSED, duration: 0.7, ease: "expo.inOut" });
    }
  };

  return (
    <>
      <header className="header" ref={header}>
        <TransitionLink className="brand" href="/" label="Home">
          <svg className="brand__mark" viewBox="0 0 32 32" aria-hidden="true">
            <path className="arc" d="M3 25 Q16 -1 29 25" />
            <circle className="dot" cx="16" cy="14" r="3.4" />
          </svg>
          Bridgeway
        </TransitionLink>
        <nav className="nav" aria-label="Primary">
          {LINKS.map((l) => (
            <TransitionLink key={l.href} href={l.href} aria-current={pathname === l.href ? "page" : undefined}>
              {l.label}
            </TransitionLink>
          ))}
        </nav>
        <TransitionLink className="btn header__cta" href="/contact" aria-current={pathname === "/contact" ? "page" : undefined}>
          Start a conversation
        </TransitionLink>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => toggle(!open)}
        >
          <span>{open ? "Close" : "Menu"}</span>
        </button>
      </header>
      <nav className={open ? "mobile-menu is-open" : "mobile-menu"} id="mobile-menu" aria-label="Mobile" ref={menu}>
        <TransitionLink href="/" label="Home" onClick={() => setOpen(false)}>Home</TransitionLink>
        {LINKS.map((l) => (
          <TransitionLink key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </TransitionLink>
        ))}
        <TransitionLink href="/contact" onClick={() => setOpen(false)}>Contact</TransitionLink>
      </nav>
    </>
  );
}
