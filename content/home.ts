import { REPLY } from "./enquiry";
import { STANDARDS } from "./standards";

/* Home page: the evidence section's sample record, one line of a gap register (illustrative, not a client's). Each row: the
   label, its value, and the note that explains it. */
export const EVIDENCE_RECORD = {
  title: "A sample line from a gap register",
  ref: "ISO/IEC 27001, GR-014",
  rows: [
    ["Control", "A.5.18 Access rights", "The part of the standard this line answers to. Here, how access is granted, reviewed and removed."],
    ["Gap", "Leavers' access is removed, but not recorded", "What is missing, in one sentence. The work is being done, but nothing proves it."],
    ["Owner", "IT lead", "Each procedure has a role that runs it and answers for it."],
    ["Due", "Phase 03, week 9", "You always know which phase you are in and what comes next."],
    ["Evidence", "Leaver checklist, signed and filed", "Every checkpoint leaves a record that someone can find and check."],
    ["Status", "Closed", "A line closes once its evidence is on file and can be checked."],
  ],
};

/* Home page FAQ. Every answer restates something the site already says (phases, services, standards, the enquiry reply time);
   nothing here is a new claim. Bridgeway prepares companies; accredited certification bodies certify them. Questions name ISO
   where a searcher would, so each still makes sense out of context (a search result, an AI answer, a screen reader's list).
   The same list feeds the page's FAQPage structured data (app/page.tsx). */
export const lowerFirst =(s: string) => (/^[A-Z]{2}/.test(s) ? s : s[0].toLowerCase() + s.slice(1)); // keeps "AI" and "IT"
const STANDARD_LIST = STANDARDS.map((s, i) => `${i ? lowerFirst(s.fullName) : s.fullName} (${s.shortCode})`); // opens the answer

export const FAQS = [
  {
    q: "Does Bridgeway issue the ISO certificate?",
    a: "No. An accredited certification body audits you and issues the certificate. We prepare your management system and your evidence for that audit, then support your team through it and the questions that follow.",
  },
  {
    q: "Which ISO standards do you prepare companies for?",
    a: `${STANDARD_LIST.slice(0, -1).join(", ")} and ${STANDARD_LIST.at(-1)}. If you are not sure which one applies, tell us who is asking for it and we help you scope it.`,
  },
  {
    q: "How much does ISO certification preparation cost?",
    a: `We quote each engagement once we know three things: the standard, what the certificate will cover and what you already have in place. Prices are not published. Send us those through the enquiry form and we reply within ${REPLY.within} to talk through your scope.`,
  },
  {
    q: "How long does it take to get ready for an ISO audit?",
    a: "It depends on three things: the standard, how much of the business the certificate covers, and how much already runs. We plan the six phases back from your deadline, and once the gap assessment is done we tell you whether that date holds.",
  },
  {
    q: "We already have some policies. Do we start again?",
    a: "No. We start from the policies, records and owners you already have, and build on them rather than replace them. The gap assessment shows exactly what is missing.",
  },
  {
    q: "How much of our team's time does ISO preparation take?",
    a: "Each process needs a named owner with time set aside to run it, and leadership needs time for the management review. For the internal audit we need access to people and records to sample. We do the writing, testing and preparation around that.",
  },
  {
    q: "What do we have at the end?",
    a: "An audit-ready evidence file: a signed-off gap register, an approved scope and policy set, procedures with their operating records, internal audit findings that are closed or scheduled, and minuted management review decisions.",
  },
  {
    q: "What happens after ISO certification?",
    a: "The certification body returns for surveillance audits. If you want, we keep the system current in between, with a yearly internal audit and management review, so each visit is routine.",
  },
];
