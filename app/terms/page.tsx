import type { Metadata } from "next";
import { LegalPage } from "@/components/site/LegalPage";

export const metadata: Metadata = {
  title: "Terms of use",
  description: "The terms that apply when you use the Bridgeway website and when you contact us about our services.",
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of use"
      updated="13 December 2026"
      draft
      intro="These terms apply to your use of this website. They do not form a contract for our services; that comes later, in writing, once we have agreed the scope."
      sections={[
        {
          title: "About this website",
          body: [
            "This website describes the services Bridgeway offers and lets you start a conversation with us. The information on it is general and does not constitute advice on your specific obligations under any standard.",
          ],
        },
        {
          title: "Certification",
          body: [
            "Bridgeway does not certify organisations. Accredited certification bodies issue certificates. We prepare you for their audit, and we cannot promise that any certification body will grant a certificate.",
          ],
        },
        {
          title: "Enquiries and quotes",
          body: [
            "Submitting the enquiry form does not commit you or us to anything. We quote for work once we understand the scope, and no price on this website is a fixed figure.",
          ],
        },
        {
          title: "Using the site",
          body: [
            "You may use this site for lawful purposes. You must not try to disrupt it, attempt to gain access to parts of it you are not meant to reach, or send it content that is unlawful, misleading or harmful.",
          ],
        },
        {
          title: "Our content",
          body: [
            "The text, design and other content on this website belong to Bridgeway or are used with permission. You may view, print and share pages for your own use. You may not copy or reuse them commercially without our written permission.",
          ],
        },
        {
          title: "Links to other sites",
          body: [
            "This site may link to other sites. We do not control those sites and are not responsible for their content or practices.",
          ],
        },
        {
          title: "Liability",
          body: [
            "We provide this website as it is. To the extent the law allows, we are not liable for loss arising from your use of it or from reliance on its content. Nothing in these terms limits liability that cannot be limited by law, such as liability for death or personal injury caused by negligence, or for fraud.",
          ],
        },
        {
          title: "Governing law",
          body: [
            "These terms are governed by the law of England and Wales. The courts of England and Wales have jurisdiction over any dispute about them.",
          ],
        },
        {
          title: "Changes to these terms",
          body: [
            "We may change these terms. The date at the top shows when they last changed. Continuing to use the site after a change means you accept the updated terms.",
          ],
        },
      ]}
    />
  );
}
