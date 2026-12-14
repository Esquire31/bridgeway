"use client";

import { usePathname } from "next/navigation";

/* The address the visitor asked for, shown on the 404 page. */
export function CurrentPath() {
  return <code className="page-hero__path">{usePathname()}</code>;
}
