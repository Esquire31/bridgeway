/* Home page: the evidence section's sample record (one line of a gap register, illustrative, not a client's) and checklist. */
export const EVIDENCE_RECORD = {
  title: "Gap register · ISO/IEC 27001",
  ref: "GR-014",
  rows: [
    ["Control", "A.5.18 Access rights"],
    ["Gap", "Leavers' access is removed, but not recorded"],
    ["Owner", "IT lead"],
    ["Due", "Phase 03, week 9"],
    ["Evidence", "Leaver checklist, signed and filed"],
    ["Status", "Closed"],
  ],
};

export const EVIDENCE_CHECKLIST = [
  { title: "Named owners", text: "Each procedure has a role that runs it and answers for it." },
  { title: "Dated records", text: "Every checkpoint leaves a record that someone can find and check." },
  { title: "Visible progress", text: "You always know which phase you are in and what comes next." },
];
