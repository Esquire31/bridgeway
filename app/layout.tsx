import type { Metadata } from "next";
import { Anton, Inter_Tight } from "next/font/google";
import { CursorTrail } from "@/components/effects/CursorTrail";
import { PointerGlow } from "@/components/effects/PointerGlow";
import { PageMotion } from "@/components/motion/PageMotion";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { PaletteToggle } from "@/components/effects/PaletteToggle";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { TransitionProvider } from "@/components/motion/TransitionProvider";
import "./globals.css";

const display = Anton({ subsets: ["latin"], weight: "400", variable: "--f-display", display: "swap" });
const body = Inter_Tight({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--f-body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://bridgeway.example"),
  title: { default: "Bridgeway | ISO certification preparation", template: "%s | Bridgeway" },
  description:
    "Bridgeway prepares your company for ISO certification through a visible path: phases, named owners and checkpoints. Bridgeway does not certify; accredited certification bodies issue certificates.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <body>
        {/* Marks the page as scripted before first paint, so hidden-before-animate states apply only with JavaScript. */}
        {/* Also applies the palette picked in the temporary palette picker before first paint, only while the picker is shown (?palettes). */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('js');try{if(/[?&]palettes/.test(location.search)||sessionStorage.getItem('bw-palettes')==='1'){var p=localStorage.getItem('bw-palette');if(p&&p!=='neutral')document.documentElement.dataset.palette=p}}catch(e){}",
          }}
        />
        <TransitionProvider>
          <SmoothScroll />
          <PageMotion />
          <PointerGlow />
          <CursorTrail />
          <a className="skip-link" href="#main">
            Skip to content
          </a>
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
          <PaletteToggle />
        </TransitionProvider>
      </body>
    </html>
  );
}
