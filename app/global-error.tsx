"use client"; // error boundaries must be client components

import { Anton, Inter_Tight } from "next/font/google";
import { ErrorHero } from "@/components/sections/shared/ErrorHero";
import "./globals.css";

// Replaces the root layout when it fails, so it brings its own document, fonts and styles, and leaves out the header
// and footer in case they are what broke.
const display = Anton({ subsets: ["latin"], weight: "400", variable: "--f-display", display: "swap" });
const body = Inter_Tight({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--f-body", display: "swap" });

export default function GlobalError({ error, retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <main id="main">
          <ErrorHero error={error} retry={retry} />
        </main>
      </body>
    </html>
  );
}
