"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { LayeredDrawer } from "@/components/layout/LayeredDrawer";
import { BrandLogo } from "@/components/ui/BrandLogo";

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
          <BrandLogo className="brand__logo" />
        </TransitionLink>
        {pathname !== "/contact" && (
          <TransitionLink className="btn header__cta" href="/contact">
            <span className="header__cta-long">Start a conversation</span>
            <span className="header__cta-short">Contact</span>
          </TransitionLink>
        )}
      </header>
      <LayeredDrawer open={open} pathname={pathname} onClose={close} toggle={toggle} />
    </>
  );
}
