/* The standards Bridgeway prepares organisations for. One list feeds the home marquee and stack, the standards page and the enquiry form.
   image: an Unsplash photo id (free licence), shown on the home stack's hover; see unsplashUrl. */
export const unsplashUrl = (image: string) => `https://images.unsplash.com/${image}?w=560&h=420&fit=crop&q=70&auto=format`;

export const STANDARDS = [
  { id: "27001", image: "photo-1614064641938-3bbee52942c7", code: "ISO/IEC 27001", shortCode: "ISO 27001", name: "Information security", fullName: "Information security", summary: "Risk-based controls for information across people, processes and technology.", description: "Risk-based controls that protect information across people, processes and technology." },
  { id: "9001", image: "photo-1758873263563-5ba4aa330799", code: "ISO 9001", shortCode: "ISO 9001", name: "Quality management", fullName: "Quality management", summary: "Consistent processes that meet customer and regulatory expectations.", description: "Consistent processes that meet customer and regulatory expectations, with improvement built in." },
  { id: "14001", image: "photo-1508791290064-c27cc1ef7a9a", code: "ISO 14001", shortCode: "ISO 14001", name: "Environmental", fullName: "Environmental management", summary: "Environmental aspects, legal obligations and continual improvement.", description: "Environmental aspects, legal obligations and continual improvement, managed on a clear cycle." },
  { id: "45001", image: "photo-1768158988512-ad31657fe5b8", code: "ISO 45001", shortCode: "ISO 45001", name: "Health and safety", fullName: "Occupational health and safety", summary: "Hazard control and worker participation at the centre of the system.", description: "Hazard control and worker participation at the centre of the system." },
  { id: "42001", image: "photo-1697577418970-95d99b5a55cf", code: "ISO/IEC 42001", shortCode: "ISO 42001", name: "AI management", fullName: "AI management", summary: "Governance for the responsible development and use of AI systems.", description: "Governance for the responsible development and use of AI systems within an organisation." },
  { id: "27701", image: "photo-1713370389454-f3adbac10520", code: "ISO/IEC 27701", shortCode: "ISO 27701", name: "Privacy", fullName: "Privacy information management", summary: "Extends an information security system to personal data protection.", description: "Extends an information security system to cover the protection of personal data." },
  { id: "22301", image: "photo-1780445392484-38a4852a1fd8", code: "ISO 22301", shortCode: "ISO 22301", name: "Business continuity", fullName: "Business continuity", summary: "Keeping critical services running through disruption.", description: "Planning for how critical services keep running through disruption, and how they recover." },
  { id: "13485", image: "photo-1784864535284-fc27093e5863", code: "ISO 13485", shortCode: "ISO 13485", name: "Medical devices", fullName: "Medical device quality", summary: "Quality system requirements for designing and making medical devices.", description: "Quality system requirements for organisations that design, make or service medical devices." },
  { id: "20000-1", image: "photo-1558494949-ef010cbdcc31", code: "ISO/IEC 20000-1", shortCode: "ISO/IEC 20000-1", name: "IT service management", fullName: "IT service management", summary: "Services run to agreed quality for the people who depend on them.", description: "Services run to agreed quality for the people and organisations that depend on them." },
];

/* Standards page: what we establish before any price is quoted. */
export const SCOPE_QUESTIONS = [
  { title: "Who asks, and by when", text: "Your customer, tender or regulator sets the standard and the deadline. We start there." },
  { title: "What is in the boundary", text: "Sites, business units and processes that the certificate will cover." },
  { title: "What already exists", text: "Policies, records and owners you already have. We build on them rather than replace them." },
];
