"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type ComponentProps, type MouseEvent } from "react";
import { gsap, reduceMotion } from "@/lib/gsap";
import { useNavigate } from "@/components/motion/TransitionProvider";

const TITLES: Record<string, string> = {
  "/": "Home",
  "/services": "Services",
  "/standards": "Standards",
  "/company": "Company",
  "/contact": "Contact",
};

type Props = Omit<ComponentProps<typeof Link>, "href"> & {
  href: string;
  /** The label shown on the curtain while the page changes. Defaults to the page name. */
  label?: string;
  /** Pulls the button toward the pointer on fine-pointer devices. */
  magnetic?: boolean;
};

export function TransitionLink({ href, label, magnetic, onClick, ref, ...rest }: Props) {
  const navigate = useNavigate();
  const pathname = usePathname();
  const local = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const el = local.current;
    if (!magnetic || !el || reduceMotion() || !window.matchMedia("(pointer: fine)").matches) return;
    const qx = gsap.quickTo(el, "x", { duration: 0.8, ease: "elastic.out(1, 0.4)" });
    const qy = gsap.quickTo(el, "y", { duration: 0.8, ease: "elastic.out(1, 0.4)" });
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      qx((e.clientX - (r.left + r.width / 2)) * 0.25);
      qy((e.clientY - (r.top + r.height / 2)) * 0.35);
    };
    const leave = () => {
      qx(0);
      qy(0);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [magnetic]);

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (href.startsWith("#") || href === pathname) return; // same page: let the anchor scroll
    e.preventDefault();
    navigate(href, label ?? TITLES[href] ?? "Bridgeway");
  };

  return (
    <Link
      href={href}
      ref={(node) => {
        local.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      }}
      onClick={handleClick}
      {...rest}
    />
  );
}
