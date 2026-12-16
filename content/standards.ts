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

/* Each standard's own page lives at /standards/iso-<id>; the home stack's anchors used the same form. */
export const standardSlug = (id: string) => `iso-${id}`;

/* Per-standard page copy: who asks for it, what the standard itself requires, and the questions buyers search before hiring.
   Facts are about the standards, not claims about Bridgeway's results. Check version-specific lines when a standard is revised. */
type Item = { title: string; text: string };
export const STANDARD_PAGES: Record<string, { who: string; covers: Item[]; faqs: { q: string; a: string }[] }> = {
  "27001": {
    who: "Enterprise customers ask for it in security questionnaires and tenders, as do partners who share data with you. It is common in SaaS, IT services, fintech and outsourcing.",
    covers: [
      { title: "Risk assessment and treatment", text: "You identify risks to the confidentiality, integrity and availability of information, and decide how to treat each one." },
      { title: "Annex A controls", text: "93 controls in four themes: organisational, people, physical and technological. You record which apply, and why, in a Statement of Applicability." },
      { title: "The management system", text: "Clauses 4 to 10: context, leadership, planning, support, operation, performance evaluation and improvement." },
    ],
    faqs: [
      { q: "What is the difference between ISO 27001 and SOC 2?", a: "ISO 27001 is an international standard: an accredited certification body audits your management system and issues a certificate. SOC 2 is an attestation report from a CPA firm against AICPA criteria, common with US customers. Many controls overlap, so evidence built for one helps with the other." },
      { q: "Do we have to implement all 93 Annex A controls?", a: "No. Your risk assessment decides which controls apply. The Statement of Applicability lists every control, whether it applies, and the reason for each exclusion." },
      { q: "Which version of ISO 27001 applies now?", a: "ISO/IEC 27001:2022. The transition from the 2013 version ended on 31 October 2025, so certificates are now issued against the 2022 version." },
    ],
  },
  "9001": {
    who: "Larger customers, public tenders and supplier approval processes ask for it, in manufacturing, construction, engineering, logistics and services.",
    covers: [
      { title: "Customer requirements", text: "How you understand what customers need, confirm you can deliver it, and handle complaints." },
      { title: "Controlled processes", text: "Defined processes with owners, inputs, outputs and measures, including control of suppliers and outsourced work." },
      { title: "Improvement", text: "Nonconformities, corrective actions, internal audit and management review that lead to change." },
    ],
    faqs: [
      { q: "Is ISO 9001 only for manufacturers?", a: "No. It applies to any organisation that delivers a product or service, including software, professional services, logistics and public bodies. The scope states which activities the certificate covers." },
      { q: "Does ISO 9001 need a quality manual?", a: "The standard asks for documented information where it requires it, and enough to run your processes well. A manual is optional; many teams keep a short one as an overview." },
      { q: "Can ISO 9001 be combined with other ISO standards?", a: "Yes. ISO management system standards share one structure, so ISO 9001 runs well alongside ISO 14001, ISO 45001 or ISO 27001 as a single integrated system." },
    ],
  },
  "14001": {
    who: "Large customers reporting on their supply chain ask for it, as do public tenders and organisations with environmental permits or sustainability commitments.",
    covers: [
      { title: "Environmental aspects", text: "The ways your activities, products and services interact with the environment, and which of them are significant." },
      { title: "Compliance obligations", text: "The legal and other requirements that apply to you, and how you check that you meet them." },
      { title: "Life-cycle perspective", text: "Environmental impacts from sourcing to end of life, where you can control or influence them." },
    ],
    faqs: [
      { q: "Does ISO 14001 set environmental targets?", a: "No. It sets no limits or targets. You set objectives from your significant aspects and obligations, then show progress against them." },
      { q: "Does ISO 14001 cover our carbon footprint?", a: "Energy use and emissions are usually significant aspects, so they are managed within the system. Calculating and verifying a carbon footprint falls under other standards, such as ISO 14064." },
      { q: "Does ISO 14001 certification prove legal compliance?", a: "No. It requires you to identify your legal obligations, evaluate compliance at planned intervals and act on gaps, which makes compliance far easier to show." },
    ],
  },
  "45001": {
    who: "Clients and tenders ask for it in construction, manufacturing, energy, logistics and facilities services, where safety has to be managed and shown.",
    covers: [
      { title: "Hazards and risks", text: "Finding hazards and assessing risks in routine and non-routine work, including for contractors and visitors." },
      { title: "Worker participation", text: "Consulting workers, and non-managerial workers in particular, on decisions about health and safety." },
      { title: "Incidents and emergencies", text: "Reporting and investigating incidents, and planning and testing the response to emergencies." },
    ],
    faqs: [
      { q: "Has ISO 45001 replaced OHSAS 18001?", a: "Yes. OHSAS 18001 was withdrawn and certified organisations migrated to ISO 45001. Existing OHSAS 18001 procedures are a useful starting point." },
      { q: "Does ISO 45001 cover contractors?", a: "Yes. You control the risks of contracted and outsourced work, and coordinate with contractors on the hazards they bring and face." },
      { q: "Is ISO 45001 the same as complying with health and safety law?", a: "No. It is a management system that helps you meet your legal requirements and keep improving. The law where you operate still applies in full." },
    ],
  },
  "42001": {
    who: "Customers and partners buying AI-based products ask for it, and organisations preparing for AI regulation, such as the EU AI Act, use it to structure their governance.",
    covers: [
      { title: "AI risk assessment", text: "Identifying the risks of the AI systems you develop, provide or use, and deciding how to treat them." },
      { title: "AI impact assessment", text: "Assessing the possible consequences of an AI system for individuals, groups and society." },
      { title: "Annex A controls", text: "Controls for AI policy, roles, resources, the system life cycle, data, information for interested parties and third parties." },
    ],
    faqs: [
      { q: "Does ISO 42001 apply if we only use AI tools?", a: "Yes. It applies to organisations that develop, provide or use AI systems. Your role sets the scope and the controls that apply." },
      { q: "Does ISO 42001 make us compliant with the EU AI Act?", a: "Not on its own. The two overlap on risk management, data governance and transparency, so the system produces much of the evidence the Act expects. Legal obligations still need their own review." },
      { q: "Can ISO 42001 be combined with ISO 27001?", a: "Yes. Both use the same management system structure, so they can run as one system with joint internal audits and a single management review." },
    ],
  },
  "27701": {
    who: "Customers who need evidence of how you handle personal data ask for it, often alongside GDPR and other data protection laws. It is common for SaaS, HR, health and marketing platforms.",
    covers: [
      { title: "Controller and processor roles", text: "Separate controls for organisations that decide how personal data is used and those that process it for others." },
      { title: "Privacy risk", text: "Assessing risks to the people whose data you hold, not only to the organisation." },
      { title: "Rights and records", text: "Requests from individuals, records of processing, and how data is shared, transferred and deleted." },
    ],
    faqs: [
      { q: "Does ISO 27701 prove GDPR compliance?", a: "No certificate proves compliance with the law. ISO 27701's controls line up closely with GDPR obligations, so the evidence it produces supports your accountability under it." },
      { q: "Are we a controller or a processor under ISO 27701?", a: "Often both: a controller for your own staff and customer data, and a processor for data you handle for clients. The scope records which roles apply, and the controls follow." },
      { q: "How does ISO 27701 relate to ISO 27001?", a: "They share a structure and many controls. Organisations that hold ISO 27001 usually extend that system to privacy rather than build a second one." },
    ],
  },
  "22301": {
    who: "Customers who depend on your service staying up ask for it: financial services, outsourcing, IT and data centre providers, logistics and public services.",
    covers: [
      { title: "Business impact analysis", text: "Which activities matter most, how quickly each must recover, and what they depend on." },
      { title: "Strategies and plans", text: "How you keep or restore those activities, written as plans people can follow under pressure." },
      { title: "Exercising and testing", text: "Exercises that show the plans work and find what needs to change." },
    ],
    faqs: [
      { q: "What is the difference between business continuity and disaster recovery?", a: "Disaster recovery restores IT systems. Business continuity covers the whole activity, including people, sites, suppliers and systems, and how the service carries on while recovery happens." },
      { q: "How often does ISO 22301 require testing?", a: "At planned intervals and when significant changes occur. Exercises range from a desk-based walkthrough to a live test; the programme should cover your plans over time." },
      { q: "Does ISO 22301 overlap with ISO 27001?", a: "Yes. ISO 27001 includes controls for information security during disruption and ICT readiness, and both share one management system structure, so they combine well." },
    ],
  },
  "13485": {
    who: "Regulators and distributors expect it of medical device makers, and device makers ask it of contract manufacturers and critical suppliers.",
    covers: [
      { title: "Design and development", text: "Planning, inputs, outputs, review, verification, validation and transfer, with a design file for each device." },
      { title: "Risk management", text: "Risk management throughout product realisation, usually applied with ISO 14971." },
      { title: "Traceability and post-market", text: "Traceability of components and devices, complaint handling, and reporting to regulators." },
    ],
    faqs: [
      { q: "How is ISO 13485 different from ISO 9001?", a: "ISO 13485 is based on ISO 9001 but centres on regulatory requirements and product safety rather than customer satisfaction. It asks for more documentation, validation and traceability." },
      { q: "Is ISO 13485 required for medical device approval?", a: "In the EU, the MDR and IVDR require a quality management system, and ISO 13485 is the usual way to show one. In the US, the FDA's Quality Management System Regulation, in force since February 2026, incorporates ISO 13485 by reference." },
      { q: "Do suppliers to medical device companies need ISO 13485?", a: "Not always, but device makers must control their suppliers, so contract manufacturers and critical component suppliers are often asked for it." },
    ],
  },
  "20000-1": {
    who: "IT outsourcing contracts, managed service tenders and public sector buyers ask for it, and internal IT teams use it to run services for the wider business.",
    covers: [
      { title: "Service level management", text: "Agreed service levels, how they are measured and how performance is reported." },
      { title: "Incidents, requests and problems", text: "How issues are logged, prioritised and resolved, and how their causes are removed." },
      { title: "Change, release and configuration", text: "Controlled change to services and to the configuration items they depend on." },
    ],
    faqs: [
      { q: "What is the difference between ISO/IEC 20000-1 and ITIL?", a: "ITIL is guidance on IT service management practice. ISO/IEC 20000-1 is a standard with requirements you can be certified against. Teams that follow ITIL usually have much of what it needs." },
      { q: "Can an internal IT team get ISO/IEC 20000-1?", a: "Yes. The customers can be internal, such as the business units an IT department serves, as long as the services and scope are defined." },
      { q: "Does ISO/IEC 20000-1 overlap with ISO 27001?", a: "Yes. Both use the same management system structure and share areas such as incident, supplier and capacity management, so they are often run together." },
    ],
  },
};

/* Standards page: what we establish before any price is quoted. */
export const SCOPE_QUESTIONS = [
  { title: "Who asks, and by when", text: "Your customer, tender or regulator sets the standard and the deadline. We start there." },
  { title: "What is in the boundary", text: "Sites, business units and processes that the certificate will cover." },
  { title: "What already exists", text: "Policies, records and owners you already have. We build on them rather than replace them." },
];
