/* A question list as FAQPage structured data, so search engines and AI answers can quote it. "<" is escaped so no answer
   can close the script tag. */
export const faqJsonLd = (items: { q: string; a: string }[]) =>
  JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  }).replace(/</g, "\\u003c");
