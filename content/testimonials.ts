/* What clients say after the audit: their words, who they are, and the outcome a buyer checks first.
   PLACEHOLDER: no testimonials have been supplied. Every entry below is invented and marked placeholder: true, and they
   show in every build, deployments included, while the site is in development. Before launch, replace each with a real,
   approved quote (or an anonymised one) and drop its placeholder flag, or delete it: with no entries the section hides. */
export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  /** As it reads after the role: "Acme Ltd", or anonymised as "a 140-person SaaS company". */
  company: string;
  /** The proof a buyer checks first: the standard, the audit result, and one figure set large (value, then what it counts). */
  standard: string;
  result: string;
  figure: { value: string; label: string };
  placeholder?: boolean;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "We knew what was due every week and who owned it. The stage 2 audit felt like a review of work we already understood.",
    name: "Firstname Lastname",
    role: "Head of Security",
    company: "a 140-person software company",
    standard: "ISO/IEC 27001",
    result: "Certified at stage 2",
    figure: { value: "34", label: "weeks to certificate" },
    placeholder: true,
  },
  {
    quote: "They built the procedures with our people, not for them. A year on, the system still runs without anyone chasing it.",
    name: "Firstname Lastname",
    role: "Quality Manager",
    company: "a precision engineering manufacturer",
    standard: "ISO 9001",
    result: "First surveillance audit passed",
    figure: { value: "0", label: "major findings" },
    placeholder: true,
  },
  {
    quote: "Our customer gave us nine months. The plan started from that date and told us early what was at risk.",
    name: "Firstname Lastname",
    role: "Chief Operating Officer",
    company: "a logistics provider",
    standard: "ISO 14001",
    result: "Certified on the customer's deadline",
    figure: { value: "28", label: "weeks to certificate" },
    placeholder: true,
  },
];
