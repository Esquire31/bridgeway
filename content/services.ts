/* The six services. phases: where each sits on the six-phase path (0 = after certification). deliverables: what the client
   keeps, taken from the phases' checkpoints. */
export const SERVICES = [
  { title: "ISO gap assessment", text: "We compare your current controls with each clause of the chosen standard and record every gap by priority and owner.", phases: [1], deliverables: ["Gap register, signed off by your sponsor", "Prioritised plan to close each gap"] },
  { title: "Management system build-out", text: "We design the policies, procedures and records your management system needs, then help your team run them until they hold without us.", phases: [2, 3], deliverables: ["Scope statement and approved policy set", "Procedures, with their first operating records"] },
  { title: "Internal audit", text: "We audit the system the way a certification body will, so findings surface while there is still time to close them properly.", phases: [4], deliverables: ["Internal audit report", "Findings log, each finding owned and scheduled"] },
  { title: "Management review support", text: "We prepare the inputs and agenda for leadership review, take the minutes, and track the decisions the review creates.", phases: [5], deliverables: ["Review inputs and agenda", "Minutes, with decisions assigned to owners"] },
  { title: "Certification body audit support", text: "We prepare the evidence file and your team for the certification body audit, and coordinate the follow-up questions that come after it.", phases: [6], deliverables: ["Audit-ready evidence file", "Responses to the auditor's follow-up questions"] },
  { title: "Surveillance support", text: "After certification, we keep the system current between the certification body's periodic audits, so the next visit is routine.", phases: [0], deliverables: ["Yearly internal audit and management review", "Preparation for each surveillance audit"] },
];
