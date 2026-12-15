import { CONTACT_EMAIL } from "./navigation";
import { STANDARDS } from "./standards";

/* The enquiry form's steps and the choices offered in each. */
export const STEPS = ["Standards in scope", "Your company", "Readiness and deadline", "How to reach you"];

/* Step 1's choices, named first (the code is what a customer's request quotes), grouped into families. */
const FAMILIES: { title: string; ids: string[] }[] = [
  { title: "Information and technology", ids: ["27001", "27701", "42001", "20000-1"] },
  { title: "Quality", ids: ["9001", "13485"] },
  { title: "Environment, safety and continuity", ids: ["14001", "45001", "22301"] },
];
export const STANDARD_GROUPS = FAMILIES.map((f) => ({
  title: f.title,
  choices: f.ids.map((id) => {
    const s = STANDARDS.find((x) => x.id === id)!;
    return { value: s.id, label: s.name, code: s.code }; // the short name fits on one line
  }),
}));
export const NOT_SURE = { value: "other", label: "Not sure yet", code: "We help you scope it" };
export const STANDARD_LABEL = (value: string) =>
  value === NOT_SURE.value ? NOT_SURE.label : (STANDARDS.find((s) => s.id === value)?.shortCode ?? value);

export const SIZES = ["1 to 50 people", "51 to 250 people", "251 to 1,000 people", "More than 1,000 people"];
// "Other" reveals a text field for the user's own industry.
export const INDUSTRIES = ["Agriculture", "IT and software", "Manufacturing", "Healthcare", "Financial services", "Retail and e-commerce", "Logistics", "Energy and utilities", "Education", "Public sector", "Other"];
export const ROLES = ["Founder or COO", "Security lead", "Quality lead", "Compliance lead", "IT lead", "Other"];
export const DEADLINES = ["Within 3 months", "3 to 6 months", "6 to 12 months", "No date yet"];
export const READINESS = ["Starting from little or nothing", "Some policies in place", "Documented, but not yet run", "Running, and need audit preparation"];

/* PLACEHOLDER: the reply promise is undecided; confirm the window and the sender before launch. */
export const REPLY = { within: "one working day", from: CONTACT_EMAIL };
