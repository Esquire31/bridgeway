/* What a client can hold Bridgeway to, written from the client's side. */
export const VALUES = [
  { title: "The whole path, up front", text: "Before work starts you see all six phases, what your team provides at each one, and the checkpoint that closes it." },
  { title: "Records, not assurances", text: "Progress is shown in records you can open: a signed gap register, approved policies, closed findings." },
  { title: "Your deadline sets the plan", text: "We plan backwards from the date your customer, tender or regulator has set, and tell you early if it is at risk." },
  { title: "Honest about our role", text: "We prepare you for certification. Accredited certification bodies issue certificates, and we never suggest otherwise." },
];

export const OWNERSHIP = [
  { title: "Your people run the system", text: "Owners are named at the start, and they run their processes with us before they run them alone." },
  { title: "Scope before price", text: "We agree what is in the boundary before we quote. Pricing is never published as a fixed figure." },
  { title: "Plain reporting at each checkpoint", text: "You see what was done, what is open and who owns it, every time a phase closes." },
];

/* PLACEHOLDER: invented consultants. No team details have been supplied; replace every entry before launch.
   photo: a 4:5 portrait in public/, e.g. "/people/name.jpg"; without one the frame shows initials. */
type Person = { name: string; role: string; credentials: string[]; leads: string[]; photo?: string };
export const PEOPLE: Person[] = [
  {
    name: "Asha Menon",
    role: "Lead consultant, information security and privacy",
    credentials: ["ISO/IEC 27001 Lead Auditor", "ISO/IEC 27701 Lead Implementer"],
    leads: ["27001", "27701", "42001"],
  },
  {
    name: "Daniel Okafor",
    role: "Lead consultant, quality and medical devices",
    credentials: ["ISO 9001 Lead Auditor", "ISO 13485 Lead Auditor"],
    leads: ["9001", "13485"],
  },
  {
    name: "Clara Weiss",
    role: "Lead consultant, environment, health and safety",
    credentials: ["ISO 14001 Lead Auditor", "ISO 45001 Lead Auditor"],
    leads: ["14001", "45001"],
  },
  {
    name: "Tomás Rivera",
    role: "Lead consultant, continuity and IT services",
    credentials: ["ISO 22301 Lead Auditor", "ISO/IEC 20000-1 Lead Implementer"],
    leads: ["22301", "20000-1"],
  },
];

/* PLACEHOLDER: an invented, anonymised engagement. No case studies have been supplied; replace before launch.
   weeks: [first, last] week of each phase, in the order of PHASES. */
export const ENGAGEMENT = {
  client: "A 140-person software company",
  ask: "An enterprise customer made ISO/IEC 27001 a condition of renewal, nine months out.",
  totalWeeks: 34,
  weeks: [[1, 3], [4, 7], [8, 22], [23, 26], [27, 27], [28, 34]] as [number, number][],
  outcome: "The certification body recommended certification at stage 2, with two minor findings closed within 30 days.",
};
