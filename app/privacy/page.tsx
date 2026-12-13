import type { Metadata } from "next";
import { LegalPage } from "@/components/site/LegalPage";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How Bridgeway collects, uses and keeps the personal details you send us, and your rights over them.",
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      updated="13 December 2026"
      draft
      intro="This notice explains what we collect when you start a conversation with us, why we use it, and what you can ask us to do with it."
      sections={[
        {
          title: "Who we are",
          body: [
            "Bridgeway prepares organisations for ISO certification. We are the controller of the personal details described here. You can reach us at hello@bridgeway.example.",
          ],
        },
        {
          title: "What we collect",
          body: [
            "When you use the enquiry form, we collect the details you give us:",
            [
              "the standards you want to work towards",
              "your company name, company size and your role",
              "when you need certification and where you stand today",
              "your name and work email address",
              "any message you add (optional)",
            ],
            "We do not collect payment details through this website. The site itself keeps no record of who you are beyond the enquiry you send.",
          ],
        },
        {
          title: "Why we use it",
          body: [
            "We use your details to reply to your enquiry, to understand the scope of the work you need, and to talk with you about whether we can help. If an enquiry becomes an engagement, we use the same details to run that engagement.",
            "The legal basis is taking steps at your request before a contract, and our legitimate interest in answering the enquiries we receive.",
          ],
        },
        {
          title: "How long we keep it",
          body: [
            "We keep an enquiry for 12 months if it does not lead to work, and then delete it. If you become a client, we keep the details for the length of the engagement and as long as the law requires.",
          ],
        },
        {
          title: "Who we share it with",
          body: [
            "We do not sell your details and do not share them for marketing. We use service providers, such as our hosting provider, who process them only on our instructions.",
          ],
        },
        {
          title: "Cookies",
          body: [
            "This site does not use analytics or advertising cookies. The cookie policy explains what the site stores on your device.",
          ],
        },
        {
          title: "Your rights",
          body: [
            "You can ask us for a copy of the details we hold about you, ask us to correct them, ask us to delete them, or object to how we use them. You can also complain to the Information Commissioner's Office (ICO) at ico.org.uk.",
            "To use any of these rights, email hello@bridgeway.example from the address you used on the form.",
          ],
        },
        {
          title: "Changes to this notice",
          body: [
            "We update this notice when our practices change. The date at the top shows when it last changed.",
          ],
        },
      ]}
    />
  );
}
