/* The standards Bridgeway prepares organisations for. One list feeds the home marquee and stack, the standards page and the enquiry form.
   image: an Unsplash photo id (free licence), shown on the home stack's hover and on the standard's own page; see unsplashUrl. */
export const unsplashUrl = (image: string, width = 560) =>
  `https://images.unsplash.com/${image}?w=${width}&h=${width * 0.75}&fit=crop&q=70&auto=format`; // always 4:3

export const STANDARDS = [
  { id: "27001", image: "photo-1614064641938-3bbee52942c7", code: "ISO/IEC 27001", shortCode: "ISO 27001", name: "Information security", fullName: "Information security", summary: "Risk-based controls for information across people, processes and technology.", description: "Risk-based controls that protect information across people, processes and technology." },
  { id: "9001", image: "photo-1758873263563-5ba4aa330799", code: "ISO 9001", shortCode: "ISO 9001", name: "Quality management", fullName: "Quality management", summary: "Consistent processes that meet customer and regulatory expectations.", description: "Consistent processes that meet customer and regulatory expectations, with improvement built in." },
  { id: "14001", image: "photo-1508791290064-c27cc1ef7a9a", code: "ISO 14001", shortCode: "ISO 14001", name: "Environmental", fullName: "Environmental management", summary: "Environmental aspects, legal obligations and continual improvement.", description: "Environmental aspects, legal obligations and continual improvement, managed on a clear cycle." },
  { id: "45001", image: "photo-1768158988512-ad31657fe5b8", code: "ISO 45001", shortCode: "ISO 45001", name: "Health and safety", fullName: "Occupational health and safety", summary: "Hazard control and worker participation at the centre of the system.", description: "Hazard control and worker participation at the centre of the system." },
  { id: "42001", image: "photo-1697577418970-95d99b5a55cf", code: "ISO/IEC 42001", shortCode: "ISO 42001", name: "AI management", fullName: "AI management", summary: "Governance for the responsible development and use of AI systems.", description: "Governance for the responsible development and use of AI systems within an organisation." },
  { id: "27701", image: "photo-1713370389454-f3adbac10520", code: "ISO/IEC 27701", shortCode: "ISO 27701", name: "Privacy", fullName: "Privacy information management", summary: "Protecting personal data, on its own or alongside information security.", description: "Protecting personal data, as a system of its own or alongside information security." },
  { id: "22301", image: "photo-1780445392484-38a4852a1fd8", code: "ISO 22301", shortCode: "ISO 22301", name: "Business continuity", fullName: "Business continuity", summary: "Keeping critical services running through disruption.", description: "Planning for how critical services keep running through disruption, and how they recover." },
  { id: "13485", image: "photo-1784864535284-fc27093e5863", code: "ISO 13485", shortCode: "ISO 13485", name: "Medical devices", fullName: "Medical device quality", summary: "Quality system requirements for designing and making medical devices.", description: "Quality system requirements for organisations that design, make or service medical devices." },
  { id: "20000-1", image: "photo-1558494949-ef010cbdcc31", code: "ISO/IEC 20000-1", shortCode: "ISO/IEC 20000-1", name: "IT service management", fullName: "IT service management", summary: "Services run to agreed quality for the people who depend on them.", description: "Services run to agreed quality for the people and organisations that depend on them." },
];

/* Each standard's own page lives at /standards/iso-<id>; the home stack's anchors used the same form. */
export const standardSlug = (id: string) => `iso-${id}`;

/* Per-standard page copy: who asks for it, what the standard itself requires, the documents an auditor opens
   (area: the part of the standard, by name, since clause numbers move between editions), common gaps, and the questions
   buyers search before hiring.
   Facts are about the standards, not claims about Bridgeway's results. Check version-specific lines when a standard is revised. */
type Item = { title: string; text: string };
export type Evidence = Item & { area: string; checks: string[] };
export const STANDARD_PAGES: Record<string, { who: string; covers: Item[]; evidence: Evidence[]; gaps: Item[]; faqs: { q: string; a: string }[] }> = {
  "27001": {
    who: "Enterprise customers ask for it in security questionnaires and tenders, as do partners who share data with you. It is common in SaaS, IT services, fintech and outsourcing.",
    covers: [
      { title: "Risk assessment and treatment", text: "You identify risks to the confidentiality, integrity and availability of information, and decide how to treat each one." },
      { title: "Annex A controls", text: "93 controls in four themes: organisational, people, physical and technological. You record which apply, and why, in a Statement of Applicability." },
      { title: "The management system", text: "Clauses 4 to 10: context, leadership, planning, support, operation, performance evaluation and improvement." },
    ],
    evidence: [
      { title: "Statement of Applicability", area: "Planning", text: "Every Annex A control, whether it applies to you, and the reason.", checks: ["Exclusions have a reason that holds up", "Controls marked as in place can be shown working"] },
      { title: "Risk register", area: "Planning", text: "The risks to your information, who owns each one and how you have decided to treat it.", checks: ["Owners have accepted the risk that remains", "Treatments match the Statement of Applicability"] },
      { title: "Access records", area: "Annex A", text: "Who can reach which system, who approved it and when it was last reviewed.", checks: ["Leavers lost their access, and when", "Reviews happened on the dates you planned"] },
      { title: "Supplier reviews", area: "Annex A", text: "Which suppliers handle your information, and what you have asked of them.", checks: ["Security terms are in the contract", "Critical suppliers are reviewed, cloud services included"] },
    ],
    gaps: [
      { title: "Policies ahead of practice", text: "The policies are approved, but nobody can show them being followed. An audit samples records, so each process has to run long enough to leave some." },
      { title: "A list that stops at laptops", text: "Cloud services, shared drives and data held by suppliers are left out, so their risks are never assessed. Build the inventory from where information goes, not from what was bought." },
      { title: "A scope that is too narrow", text: "The certificate covers one office, but the customer asked about the product. Check the scope wording with whoever asked for the certificate before you build anything." },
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
    evidence: [
      { title: "Process map", area: "Context", text: "Your main processes, how they connect, who owns each one and how you measure it.", checks: ["The work being done matches the map", "Measures are looked at and acted on"] },
      { title: "Contract reviews", area: "Operation", text: "The check that you can meet an order before you accept it, and what happens when it changes.", checks: ["Requirements were confirmed before work began", "Changes reached the people doing the work"] },
      { title: "Supplier evaluations", area: "Operation", text: "How you choose, approve and monitor the suppliers whose work affects yours.", checks: ["Approval criteria are applied, not only written", "Poor performance led to action"] },
      { title: "Corrective actions", area: "Improvement", text: "What went wrong, why, what you changed and whether it worked.", checks: ["The cause was found, not only the symptom", "Someone checked that the fix held"] },
    ],
    gaps: [
      { title: "Goals nobody can measure", text: "“Improve quality” gives an auditor nothing to follow. Pick a few measures you already track, such as on-time delivery or returns, and give each a target and an owner." },
      { title: "Fixing the case, not the cause", text: "The customer gets a replacement, the complaint is closed, and it happens again. Record why it happened, then check later that the change worked." },
      { title: "Procedures written for the auditor", text: "The documents describe an ideal that nobody follows. Write down how the work is done now, then improve it." },
    ],
    faqs: [
      { q: "Is ISO 9001 only for manufacturers?", a: "No. It applies to any organisation that delivers a product or service, including software, professional services, logistics and public bodies. The scope states which activities the certificate covers." },
      { q: "Which version of ISO 9001 applies now?", a: "ISO 9001:2026, published on 16 September 2026. Certificates against the 2015 version can move across during a three-year transition, expected to end on 30 September 2029. If you are starting now, ask your certification body when it can audit against the 2026 version." },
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
    evidence: [
      { title: "Aspects register", area: "Planning", text: "How your activities, products and services affect the environment, and which effects matter most.", checks: ["Significance is judged the same way each time", "Abnormal conditions and emergencies are included"] },
      { title: "Legal register", area: "Planning", text: "The laws, permits and commitments that apply to you, and what each one asks for.", checks: ["It is current, and someone keeps it that way", "Compliance was evaluated and the result recorded"] },
      { title: "Operational controls", area: "Operation", text: "How you manage waste, emissions and storage, and the contractors who handle them.", checks: ["Practice on site matches the instruction", "Waste can be traced to where it went"] },
      { title: "Monitoring results", area: "Performance evaluation", text: "Readings for energy, water, waste or emissions, set against your objectives.", checks: ["Meters and instruments give results you can rely on", "Trends led to a decision"] },
    ],
    gaps: [
      { title: "A legal register bought and filed", text: "A generic list of laws does not show which ones apply to your site. Tie each entry to an activity, a permit condition and a person who checks it." },
      { title: "Nothing beyond the site", text: "Purchasing, transport and disposal are left out. The standard asks you to look across the life cycle, wherever you have control or influence." },
      { title: "Emergency plans never tried", text: "The spill kit is there, but nobody has used it. Run a drill, write down what went wrong and update the plan." },
    ],
    faqs: [
      { q: "Does ISO 14001 set environmental targets?", a: "No. It sets no limits or targets. You set objectives from your significant aspects and obligations, then show progress against them." },
      { q: "Which version of ISO 14001 applies now?", a: "ISO 14001:2026, published in April 2026. Certificates against the 2015 version can move across during a transition expected to end in May 2029. If you are starting now, ask your certification body when it can audit against the 2026 version." },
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
    evidence: [
      { title: "Risk assessments", area: "Planning", text: "The hazards in each task, who could be harmed and what controls the risk.", checks: ["Non-routine work and contractors are covered", "Protective equipment is the last control, not the first"] },
      { title: "Consultation records", area: "Leadership and workers", text: "How workers raise concerns, take part in decisions and hear what happened next.", checks: ["Workers say the same when asked on site", "Issues raised got an answer"] },
      { title: "Incident investigations", area: "Improvement", text: "Injuries, ill health and near misses, with their causes and what changed.", checks: ["Near misses are reported, not only injuries", "Actions were finished and checked"] },
      { title: "Competence records", area: "Support", text: "The training, licences and experience each role needs, and who has them.", checks: ["Certificates are in date for the work being done", "Contractors are competent for the work they do"] },
    ],
    gaps: [
      { title: "Equipment as the first answer", text: "The standard sets an order: remove the hazard, replace it, engineer it out, change how the work is done, and only then hand out protective equipment. Show that you considered the earlier steps." },
      { title: "Health left out", text: "Noise, stress, dust and shift work get less attention than accidents. Include the harm that builds up slowly." },
      { title: "Few near misses on record", text: "A near-empty log often means that people do not report, not that nothing happens. Make reporting easy, and show what changed because of it." },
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
    evidence: [
      { title: "AI system inventory", area: "Annex A", text: "The AI systems you develop, provide or use, what each is for and who owns it.", checks: ["Tools bought by individual teams are listed", "Your role is stated for each system"] },
      { title: "Impact assessments", area: "Operation", text: "What each system could mean for individuals, groups and society.", checks: ["They are repeated when a system changes", "Results feed into the risk assessment"] },
      { title: "Statement of Applicability", area: "Planning", text: "Which Annex A controls you apply, and the reason for each exclusion.", checks: ["Controls fit your role as developer, provider or user", "Exclusions have a reason that holds up"] },
      { title: "Life cycle records", area: "Annex A", text: "Requirements, data sources, test results, release decisions and monitoring for each system.", checks: ["Where data came from, and its quality, is recorded", "Someone watches the system after release"] },
    ],
    gaps: [
      { title: "AI in use, but not listed", text: "Features inside everyday software and tools that staff signed up for are missed. Ask each team what it uses before you set the scope." },
      { title: "Impact treated as security", text: "A security risk assessment looks at harm to the organisation. An impact assessment asks what the system could do to people, so it needs its own method." },
      { title: "Oversight in name only", text: "“A person reviews it” is not enough. Say who reviews, what they can see, and when they can overrule or stop the system." },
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
    evidence: [
      { title: "Records of processing", area: "Annex A", text: "What personal data you hold, why, where it goes and how long you keep it.", checks: ["The record matches the systems in use", "Each purpose has a lawful basis"] },
      { title: "Privacy risk assessment", area: "Planning", text: "The risks to the people behind the data, and how you treat them.", checks: ["Harm to individuals is assessed, not only to the business", "High-risk processing had a closer review first"] },
      { title: "Requests log", area: "Annex A", text: "Requests to see, correct or delete personal data, and how each one was handled.", checks: ["Replies went out within the time the law allows", "Deletion reached your suppliers too"] },
      { title: "Processor agreements", area: "Annex A", text: "Contracts with everyone who handles personal data for you, and everyone you handle it for.", checks: ["Instructions and sub-processors are covered", "Transfers abroad have a safeguard in place"] },
    ],
    gaps: [
      { title: "Roles left unclear", text: "The controls differ for controllers and processors, and many companies are both. Settle the role for every activity before choosing controls." },
      { title: "Retention nothing enforces", text: "The policy says two years, but the database keeps everything. Tie each period to a system, and keep proof that deletion ran." },
      { title: "A data map drawn once", text: "New tools and integrations arrive, and the map stays as it was. Add a privacy check to the way you buy and release software." },
    ],
    faqs: [
      { q: "Does ISO 27701 prove GDPR compliance?", a: "No certificate proves compliance with the law. ISO 27701's controls line up closely with GDPR obligations, so the evidence it produces supports your accountability under it." },
      { q: "Are we a controller or a processor under ISO 27701?", a: "Often both: a controller for your own staff and customer data, and a processor for data you handle for clients. The scope records which roles apply, and the controls follow." },
      { q: "How does ISO 27701 relate to ISO 27001?", a: "They share a structure and many controls. Organisations that hold ISO 27001 usually extend that system to privacy rather than build a second one. Since the 2025 edition, ISO 27701 can also be certified on its own." },
    ],
  },
  "22301": {
    who: "Customers who depend on your service staying up ask for it: financial services, outsourcing, IT and data centre providers, logistics and public services.",
    covers: [
      { title: "Business impact analysis", text: "Which activities matter most, how quickly each must recover, and what they depend on." },
      { title: "Strategies and plans", text: "How you keep or restore those activities, written as plans people can follow under pressure." },
      { title: "Exercising and testing", text: "Exercises that show the plans work and find what needs to change." },
    ],
    evidence: [
      { title: "Business impact analysis", area: "Operation", text: "Which activities matter most, and how long you can go without each one.", checks: ["Recovery times came from the business, not only IT", "Dependencies on people, sites and suppliers are shown"] },
      { title: "Continuity plans", area: "Operation", text: "Who does what, and in which order, when an activity stops.", checks: ["People named in the plan know their part", "Contact details and steps are current"] },
      { title: "Exercise reports", area: "Operation", text: "What you tested, what happened and what you changed afterwards.", checks: ["Exercises cover all the plans over time", "Lessons became actions with owners"] },
      { title: "Recovery test results", area: "Operation", text: "Proof that systems and data can be restored in the time you promised.", checks: ["The measured time is set against the target", "A missed target led to a change"] },
    ],
    gaps: [
      { title: "Targets nobody tested", text: "The plan promises four hours, but the last restore took a day. Test first, then agree a target you can meet, or invest to reach it." },
      { title: "A plan only for IT", text: "The systems come back, but there is no plan for a closed site, missing staff or a failed supplier. Start from the activity, then list everything it depends on." },
      { title: "One supplier, no alternative", text: "Your recovery depends on theirs. Ask what their plan is, how they test it and what you will do if it fails." },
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
    evidence: [
      { title: "Design and development file", area: "Design and development", text: "The record of each device type, from user needs to transfer into production.", checks: ["Every input traces to a verified output", "Changes were reviewed before they were made"] },
      { title: "Risk management file", area: "Product realisation", text: "The hazards, controls and remaining risk for each device, usually built to ISO 14971.", checks: ["Controls are verified as working", "Complaints and field data feed back into it"] },
      { title: "Validation records", area: "Production", text: "Proof that processes you cannot fully check afterwards, such as sterilisation, give the right result.", checks: ["Software used in the quality system is validated", "A change leads to a decision on revalidation"] },
      { title: "Complaint records", area: "Measurement and improvement", text: "Each complaint, whether it was investigated and whether a regulator had to be told.", checks: ["Reporting decisions were made in time, with reasons", "Trends lead to corrective action"] },
    ],
    gaps: [
      { title: "A design file written afterwards", text: "Rebuilding it at the end leaves holes between needs, tests and results. Keep it up to date as the design moves." },
      { title: "Spreadsheets never validated", text: "Software that supports production or the quality system needs validation in proportion to its risk. That includes a spreadsheet used to release a batch." },
      { title: "One rule for every supplier", text: "An office supplier and a sterilisation contractor carry very different risks. Set the level of control by what the part or service could do to the device." },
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
    evidence: [
      { title: "Service catalogue", area: "Service portfolio", text: "The services you run, who they are for and what each one depends on.", checks: ["It matches what customers receive", "Dependencies between services are shown"] },
      { title: "Service level reports", area: "Relationship and agreement", text: "Performance against what you agreed, reported to the customer at set intervals.", checks: ["Figures trace back to the tool that produced them", "Missed targets were discussed and acted on"] },
      { title: "Change records", area: "Design, build and transition", text: "What changed, who approved it, how it was tested and how to undo it.", checks: ["Emergency changes are controlled too", "Failed changes were looked into"] },
      { title: "Problem records", area: "Resolution and fulfilment", text: "The causes behind repeated incidents, and what removed them.", checks: ["Repeat incidents are linked to a problem", "Known errors are shared with the service desk"] },
    ],
    gaps: [
      { title: "Incidents closed, causes left", text: "The service is restored quickly, and the same fault returns next month. Review repeat incidents on a set date and open a problem for each cause." },
      { title: "Configuration nobody trusts", text: "The record was filled in once and has drifted since. Track fewer items, the ones your services depend on, and update them through change control." },
      { title: "Suppliers outside the system", text: "Others run part of the service, and their targets do not add up to yours. Check that supplier agreements support what you promised the customer." },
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
