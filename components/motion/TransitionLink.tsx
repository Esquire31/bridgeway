"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, type ComponentProps, type MouseEvent } from "react";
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
};

export function TransitionLink({ href, label, onClick, ref, ...rest }: Props) {
  const navigate = useNavigate();
  const pathname = usePathname();
  const local = useRef<HTMLAnchorElement>(null);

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
