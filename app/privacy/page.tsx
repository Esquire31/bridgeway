import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/shared/LegalPage";
import { PRIVACY } from "@/content/legal/privacy";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How Bridgeway collects, uses and keeps the personal details you send us, and your rights over them.",
};

export default function PrivacyPage() {
  return <LegalPage {...PRIVACY} />;
}
