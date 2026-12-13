import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/shared/LegalPage";
import { COOKIES } from "@/content/legal/cookies";

export const metadata: Metadata = {
  title: "Cookie policy",
  description: "What cookies and similar storage the Bridgeway website uses, and how to control them.",
};

export default function CookiesPage() {
  return <LegalPage {...COOKIES} />;
}
