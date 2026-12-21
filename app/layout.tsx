import type { Metadata } from "next";
import { Anton, Inter_Tight } from "next/font/google";
import { PointerGlow } from "@/components/effects/PointerGlow";
import { PageMotion } from "@/components/motion/PageMotion";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { TransitionProvider } from "@/components/motion/TransitionProvider";
import { SITE_URL } from "@/content/navigation";
import "./globals.css";

const display = Anton({ subsets: ["latin"], weight: "400", variable: "--f-display", display: "swap" });
const body = Inter_Tight({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--f-body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Bridgeway | ISO certification preparation", template: "%s | Bridgeway" },
  description:
    "Bridgeway prepares your company for ISO certification through a visible path: phases, named owners and checkpoints. Bridgeway does not certify; accredited certification bodies issue certificates.",
  robots: { index: false }, // TEMP: keeps the unfinished site out of search results; remove at launch
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <body>
        {/* Marks the page as scripted before first paint, so hidden-before-animate states apply only with JavaScript; left off
            under reduced motion, so nothing there ever waits for a script to show. .intro plays the first-load logo intro
            (logo-intro.css). */}
        <script
          dangerouslySetInnerHTML={{
            __html: "if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('js','intro')",
          }}
        />
        <TransitionProvider>
          <SmoothScroll />
          <PageMotion />
          <PointerGlow />
          <a className="skip-link" href="#main">
            Skip to content
          </a>
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
        </TransitionProvider>
      </body>
    </html>
  );
}
