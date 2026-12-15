"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { LayeredDrawer } from "@/components/layout/LayeredDrawer";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const el = header.current;
    if (!el) return;
    const onScroll = () => el.classList.toggle("is-scrolled", window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Keep the page still while the menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const close = useCallback(() => setOpen(false), []);

  return (
    <>
      <header className="header" ref={header}>
        <button
          ref={toggle}
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="menu-toggle__bars" aria-hidden="true" />
          <span className="menu-toggle__label">{open ? "Close" : "Menu"}</span>
        </button>
        <TransitionLink className="brand" href="/" label="Home">
          <svg className="brand__mark" viewBox="0 0 32 32" aria-hidden="true">
            <path className="arc" d="M3 25 Q16 -1 29 25" />
            <circle className="dot" cx="16" cy="14" r="3.4" />
          </svg>
          Bridgeway
        </TransitionLink>
        <TransitionLink className="btn header__cta" href="/contact" aria-current={pathname === "/contact" ? "page" : undefined}>
          Start a conversation
        </TransitionLink>
      </header>
      <LayeredDrawer open={open} pathname={pathname} onClose={close} toggle={toggle} />
    </>
  );
}
