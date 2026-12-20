/* The six services. Each has a row on the services page and its own page at /services/<slug>.
   image: an Unsplash photo id (free licence) for the page's opening; see unsplashUrl in content/standards.ts. The photos show
   hands, rooms and paper, not faces, so nobody is taken for Bridgeway's staff.
   phases: where it sits on the six-phase path (0 = after certification). word: the page's large title. headline: two lines
   under it, the second in the accent. when: the situation it suits. provide and keep follow the phases' own provide and
   checkpoint lines (content/phases.ts), so change them together.
   The questions are about the standards and how audits work, not claims about Bridgeway's results. */
type Item = { title: string; text: string };
export type Service = {
  slug: string;
  image: string;
  title: string;
  word: string;
  headline: [string, string];
  text: string;
  when: string;
  phases: number[];
  steps: Item[];
  provide: Item[];
  keep: Item[];
  faqs: { q: string; a: string }[];
};

export const SERVICES: Service[] = [
  {
    slug: "gap-assessment",
    image: "photo-1741201663493-6f032d310a7f",
    title: "ISO gap assessment",
    word: "Gap assessment",
    headline: ["Know the distance", "before you set a date."],
    text: "We compare your current controls with each clause of the chosen standard and record every gap by priority and owner.",
    when: "You have been asked for a certificate and need to know how far away you are, or you want to test a deadline before you promise it.",
    phases: [1],
    steps: [
      { title: "Set the boundary", text: "We start from the sites, teams and services the certificate should cover, because that decides what has to be checked." },
      { title: "Read what you have", text: "We go through your current policies and records, and note what already meets the standard." },
      { title: "Talk to the owners", text: "The people who run each process show us how it works in practice. What is written and what is done often differ." },
      { title: "Rank the gaps", text: "Every gap goes into one register with its clause, a priority and an owner. Your sponsor signs it off." },
    ],
    provide: [
      { title: "Current policies", text: "Whatever exists, in whatever state. Drafts are useful too." },
      { title: "Records", text: "Training logs, inspection reports, tickets: the everyday proof of how things run." },
      { title: "Process owners", text: "Time with each person who runs a process in scope." },
    ],
    keep: [
      { title: "Gap register", text: "Every gap, its priority and its owner, signed off by your sponsor." },
      { title: "Prioritised plan", text: "The order to close the gaps in, worked back from your deadline." },
    ],
    faqs: [
      { q: "What is the difference between a gap assessment and an internal audit?", a: "A gap assessment compares what you have with what the standard asks for, before the system is built. An internal audit tests a system that is already running, using its records. The standards require internal audits. A gap assessment is optional, but it shows how much work is ahead." },
      { q: "Do we need documents in place before a gap assessment?", a: "No. Finding little or nothing is a valid result, and it still gives you a plan. If you have policies, we build on them rather than replace them." },
      { q: "Can a gap assessment tell us if our deadline is realistic?", a: "Yes. Once the gaps are known, the six phases can be planned back from your date. If the date is at risk, you hear it then, not close to the audit." },
    ],
  },
  {
    slug: "build-out",
    image: "photo-1616628188859-7a11abb6fcc9",
    title: "Management system build-out",
    word: "Build-out",
    headline: ["Written around your work,", "run by your people."],
    text: "We design the policies, procedures and records your management system needs, then help your team run them until they hold without us.",
    when: "You know the gaps and lack the time or experience to close them, or your system exists on paper and has never been run.",
    phases: [2, 3],
    steps: [
      { title: "Fix the scope", text: "We write the scope statement and agree it with leadership, so everyone knows what the system covers." },
      { title: "Write what is needed", text: "Policies and procedures describe how your teams work, with changes only where the standard asks for more." },
      { title: "Run it together", text: "Each owner runs their process with us first, then alone." },
      { title: "Let records build up", text: "Checklists, reviews and logs start to add up. They are what an auditor will sample." },
    ],
    provide: [
      { title: "Business context", text: "Your units, your locations and how much risk you accept." },
      { title: "Named owners", text: "One person for each process, with time set aside to run it." },
      { title: "Decisions", text: "Leadership approval for the scope and the main policies." },
    ],
    keep: [
      { title: "Scope and policies", text: "Approved by leadership, and short enough to be read." },
      { title: "Procedures", text: "How each process runs, who runs it and what record it leaves." },
      { title: "First operating records", text: "Proof that the system is in use, not only written." },
    ],
    faqs: [
      { q: "How many documents does an ISO management system need?", a: "Often fewer than teams expect. Each standard names the documents and records it requires. Beyond those, you keep what your processes need to run well. Every extra document costs time, because someone has to keep it current." },
      { q: "How long does the system have to run before the audit?", a: "The ISO management system standards set no fixed period. There have to be enough records to sample, and an internal audit and a management review must have taken place. Ask your certification body what it expects to see." },
      { q: "Can we add a second standard to a system we already have?", a: "Yes. Most ISO management system standards share one structure, so a second one can use the same document control, internal audit and management review. ISO 13485 keeps its own structure, though much of it still lines up." },
    ],
  },
  {
    slug: "internal-audit",
    image: "photo-1761558794306-466448dab4bc",
    title: "Internal audit",
    word: "Internal audit",
    headline: ["Find it first,", "with time left to fix it."],
    text: "We audit the system the way a certification body will, so findings surface while there is still time to close them properly.",
    when: "Your system is running and an audit date is in sight, or nobody on your team is independent enough of the work to audit it.",
    phases: [4],
    steps: [
      { title: "Plan the audit", text: "We agree which processes, sites and records to cover, with most attention where the risk is." },
      { title: "Sample the records", text: "We pick records from across the period, not the best examples, and follow each one through." },
      { title: "Watch the work", text: "Owners show us their process. A good procedure that nobody follows is a finding." },
      { title: "Report and close", text: "Each finding gets a cause, an owner and a date, and closes once the fix is seen to work." },
    ],
    provide: [
      { title: "Access to people", text: "Short interviews with the people who run each process." },
      { title: "Access to records", text: "Everything since the system started running, so there is enough to sample." },
      { title: "An owner for each finding", text: "Someone who can change the process, not only report on it." },
    ],
    keep: [
      { title: "Internal audit report", text: "What was covered, what was sampled and what was found, including what works." },
      { title: "Findings log", text: "Each finding with its cause, owner and date, closed or scheduled." },
    ],
    faqs: [
      { q: "Can our own staff do the internal audit?", a: "Yes, if they are competent and do not audit their own work. Smaller teams often find that hard to arrange, because the people who know the system also run it." },
      { q: "How is an internal audit different from the certification audit?", a: "The internal audit is yours: you decide when it happens and use it to improve. The certification audit is carried out by an accredited certification body, which decides whether to issue the certificate." },
      { q: "What happens if the internal audit finds problems?", a: "That is what it is for. Findings are corrected before the certification audit, and the record of finding and fixing them is itself evidence that the system works." },
    ],
  },
  {
    slug: "management-review",
    image: "photo-1517502884422-41eaead166d4",
    title: "Management review support",
    word: "Review",
    headline: ["Leadership decides,", "and it is on record."],
    text: "We prepare the inputs and agenda for leadership review, take the minutes, and track the decisions the review creates.",
    when: "Leadership has not reviewed the system yet, or the last review left no decisions on record.",
    phases: [5],
    steps: [
      { title: "Gather the inputs", text: "Audit results, objectives, incidents, feedback and changes: everything the standard asks leadership to look at." },
      { title: "Set the agenda", text: "Each topic comes with a short summary and the decision leadership has to make." },
      { title: "Record the meeting", text: "We take the minutes: what was decided, who owns it and by when." },
      { title: "Follow it through", text: "We track each action until it is done, so the next review starts from facts." },
    ],
    provide: [
      { title: "Leadership time", text: "The people who can commit money and staff, in one meeting." },
      { title: "Performance data", text: "Results against your objectives for the period, good and bad." },
    ],
    keep: [
      { title: "Inputs and agenda", text: "A pack you can use again for the next review." },
      { title: "Minutes", text: "Decisions and actions, each assigned to an owner." },
    ],
    faqs: [
      { q: "Who has to attend a management review?", a: "Top management: the people who direct the organisation, or the part of it the certificate covers. They can ask others to present, but the review and its decisions are theirs." },
      { q: "How often is a management review needed?", a: "The standards say at planned intervals. Many organisations hold one a year, and some spread it over quarterly meetings. One has to take place before the certification audit." },
      { q: "Can it be part of a normal leadership meeting?", a: "Yes, as long as the required topics are covered and the decisions are recorded. Adding them to a meeting that already happens can work better than holding a separate one." },
    ],
  },
  {
    slug: "certification-audit",
    image: "photo-1762627105132-f6ed848a23bf",
    title: "Certification body audit support",
    word: "Audit support",
    headline: ["Ready for the auditor,", "and for the questions."],
    text: "We prepare the evidence file and your team for the certification body audit, and coordinate the follow-up questions that come after it.",
    when: "Your internal audit and management review are done, and the certification body audit is the next step.",
    phases: [6],
    steps: [
      { title: "Put the file in order", text: "Every clause and control points to its records, so a question is answered by opening a page." },
      { title: "Prepare the people", text: "Owners practise showing their process and finding a record, without a script." },
      { title: "Support both stages", text: "Stage 1 checks that you are ready. Stage 2 tests the system in use. We help your contact answer requests as they come." },
      { title: "Answer what follows", text: "If the auditor raises a nonconformity, we help you find the cause and send the evidence that closes it." },
    ],
    provide: [
      { title: "A named contact", text: "One person who speaks for you to the certification body." },
      { title: "The people the auditor will meet", text: "Time to prepare, and to be available on the day." },
      { title: "A certification body", text: "You choose and contract an accredited body yourself. It has to be independent of us." },
    ],
    keep: [
      { title: "Evidence file", text: "Indexed by clause and control, and yours to keep current." },
      { title: "Replies to the auditor", text: "Causes, corrections and evidence for anything that was raised." },
    ],
    faqs: [
      { q: "What is the difference between a stage 1 and a stage 2 audit?", a: "Stage 1 reviews your documents, your scope and whether you are ready. Stage 2 tests whether the system works in practice, through interviews, observation and records. The certification body decides on the certificate after stage 2." },
      { q: "What happens if the auditor finds a nonconformity?", a: "You correct it, find the cause and reply to the certification body. A major nonconformity has to be resolved before a certificate can be issued. For a minor one, the body has to accept your plan, and it checks the result at a later audit." },
      { q: "Does Bridgeway choose the certification body?", a: "No. You contract the certification body directly, and it must be independent of whoever helped you prepare. Check that it is accredited for your standard by a recognised accreditation body." },
    ],
  },
  {
    slug: "surveillance",
    image: "photo-1435527173128-983b87201f4d",
    title: "Surveillance support",
    word: "Surveillance",
    headline: ["After the certificate,", "a routine visit."],
    text: "After certification, we keep the system current between the certification body's periodic audits, so the next visit is routine.",
    when: "You hold a certificate and want each surveillance audit to be routine, or the person who ran the system has left.",
    phases: [0],
    steps: [
      { title: "Plan the year", text: "The internal audit, the management review and the main checks go into one calendar, ahead of the certification body's visit." },
      { title: "Keep up with change", text: "New sites, suppliers and systems, or a new edition of the standard, are assessed when they happen." },
      { title: "Audit and review", text: "The internal audit and management review take place every year, with their records." },
      { title: "Prepare the visit", text: "Last year's findings are closed, and the records since then are easy to find." },
    ],
    provide: [
      { title: "News of changes", text: "What is different in the business since the last audit." },
      { title: "Owners and records", text: "Access during the year, so checks do not pile up before the visit." },
    ],
    keep: [
      { title: "Yearly audit and review", text: "An internal audit and a management review, each with its records." },
      { title: "A file ready for each visit", text: "What was raised last time, how it was closed and what has changed since." },
    ],
    faqs: [
      { q: "How often are surveillance audits?", a: "At least once a calendar year, except in the year you recertify. The first one takes place within 12 months of the certification decision." },
      { q: "How long does an ISO certificate last?", a: "Three years, with surveillance audits in between. A recertification audit before it expires starts the next three-year cycle." },
      { q: "What happens when a new edition of our standard comes out?", a: "There is a transition period, often three years. The changes are assessed against your system and built in, and the certification body checks them at a scheduled audit or a separate one." },
    ],
  },
];
