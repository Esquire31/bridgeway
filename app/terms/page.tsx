import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/shared/LegalPage";
import { TERMS } from "@/content/legal/terms";

export const metadata: Metadata = {
  title: "Terms of use",
  description: "The terms that apply when you use the Bridgeway website and when you contact us about our services.",
};

export default function TermsPage() {
  return <LegalPage {...TERMS} />;
}
