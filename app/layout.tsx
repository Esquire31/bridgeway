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

// Runs before first paint, so it never waits for React. After each lap of the logo's dot it checks whether the page is ready to
// show; the fourth lap is the last, which lifts the curtain at 4 s. Past 1.7 s the logo is already flying: too late to hold.
const FIRST_PAINT = `if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
var c=document.documentElement.classList;
c.add('js','intro','is-waiting');
addEventListener('animationiteration',function lap(e){
if(e.animationName!=='intro-orbit')return;
var photo=document.querySelector('img[fetchpriority=high]');
var ready=document.readyState!=='loading'&&document.fonts.status==='loaded'&&(!photo||photo.complete);
if(ready||e.elapsedTime>2.8||(!c.contains('is-held')&&e.target.getAnimations()[0].currentTime>1700)){
c.remove('is-waiting','is-held');removeEventListener('animationiteration',lap);
}else c.add('is-held');
});
}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <body>
        {/* Marks the page as scripted before first paint, so hidden-before-animate states apply only with JavaScript; left off
            under reduced motion, so nothing there ever waits for a script to show. .intro plays the first-load logo intro,
            .is-waiting keeps it going until the page has loaded (logo-intro.css). */}
        <script dangerouslySetInnerHTML={{ __html: FIRST_PAINT }} />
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
