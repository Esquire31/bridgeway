import { STANDARDS } from "./standards";

/* The enquiry form's steps and the choices offered in each. */
export const STEPS = ["Standards in scope", "Your company", "Readiness and deadline", "How to reach you"];

export const STANDARD_CHOICES = [
  ...STANDARDS.map((s) => ({ value: s.id, label: s.code })),
  { value: "other", label: "Not sure yet" },
];

export const SIZES = ["1 to 50 people", "51 to 250 people", "251 to 1,000 people", "More than 1,000 people"];
// "Other" reveals a text field for the user's own industry.
export const INDUSTRIES = ["Agriculture", "IT and software", "Manufacturing", "Healthcare", "Financial services", "Retail and e-commerce", "Logistics", "Energy and utilities", "Education", "Public sector", "Other"];
export const ROLES = ["Founder or COO", "Security lead", "Quality lead", "Compliance lead", "IT lead", "Other"];
export const DEADLINES = ["Within 3 months", "3 to 6 months", "6 to 12 months", "No date yet"];
export const READINESS = ["Starting from little or nothing", "Some policies in place", "Documented, but not yet run", "Running, and need audit preparation"];
