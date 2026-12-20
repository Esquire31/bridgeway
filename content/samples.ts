/* Sample documents on the services page: one gap (GR-014, the line shown on the home page) followed from the gap register to
   the evidence file. Illustrative, not a client's: the page says so, and each sheet is marked Sample. The weeks follow one
   34-week plan, so keep them in step when you change one. flag: the number of the note that points at that line. */
type Field = { label: string; value: string; flag?: number };
export type SampleBlock =
  | { kind: "table"; cols: [string, string, string, string]; rows: { ref: string; text: string; detail?: string; owner: string; when: string; flag?: number }[] }
  | { kind: "fields"; fields: Field[] }
  /** One box per record sampled; missed: the positions (from 0) that failed. */
  | { kind: "checks"; checks: { label: string; sampled: number; missed: number[]; flag?: number }[] };

export const SAMPLES: { title: string; text: string; scope: string; blocks: SampleBlock[]; notes: string[] }[] = [
  {
    title: "Gap register",
    text: "Week 3. Every gap against the standard, with a priority, an owner and a date.",
    scope: "ISO/IEC 27001:2022",
    blocks: [
      {
        kind: "table",
        cols: ["Ref", "Gap", "Owner", "Due"],
        rows: [
          { ref: "GR-011", text: "Cloud services are missing from the asset list", detail: "5.9 Inventory, high priority", owner: "IT lead", when: "Week\u00a010" },
          { ref: "GR-012", text: "Two supplier contracts have no security terms", detail: "5.19 Suppliers, high priority", owner: "Finance lead", when: "Week\u00a014" },
          { ref: "GR-013", text: "Training is given, but attendance is not recorded", detail: "6.3 Awareness, medium priority", owner: "People lead", when: "Week\u00a012" },
          { ref: "GR-014", text: "Leavers' access is removed, but not recorded", detail: "5.18 Access rights, high priority", owner: "IT lead", when: "Week\u00a09", flag: 1 },
          { ref: "GR-015", text: "Backups run, but no restore has been tested", detail: "8.13 Backup, medium priority", owner: "IT lead", when: "Week\u00a016" },
        ],
      },
      { kind: "fields", fields: [{ label: "Signed off", value: "Chief operating officer, week 3", flag: 2 }] },
    ],
    notes: [
      "GR-014 says exactly what is missing: access is removed, but nothing shows it. That can be fixed, and checked.",
      "Your sponsor signs the register, so priorities are agreed before the build-out is planned.",
    ],
  },
  {
    title: "Internal audit report",
    text: "Week 25. The fix has been running since week 9, so there are records to sample.",
    scope: "5.18 Access rights",
    blocks: [
      {
        kind: "fields",
        fields: [
          { label: "Auditor", value: "Operations lead, independent of IT" },
          { label: "Sample", value: "12 leavers, weeks 9 to 24", flag: 1 },
        ],
      },
      {
        kind: "checks",
        checks: [
          { label: "Access removed on the last working day", sampled: 12, missed: [] },
          { label: "Removal recorded on a signed checklist", sampled: 12, missed: [2] },
        ],
      },
      {
        kind: "fields",
        fields: [
          { label: "Finding IA-03", value: "Minor: one leaver in week 11 has no signed checklist", flag: 2 },
          { label: "Cause", value: "The manager used the old form" },
          { label: "Action", value: "Old form withdrawn, the leaver's access rechecked and recorded" },
          { label: "Closed", value: "Week 26, after the next leaver's checklist was checked", flag: 3 },
        ],
      },
    ],
    notes: [
      "The sample starts the week the fix went in. It is not one good example, picked to pass.",
      "The audit found a miss while there was still time to correct it. That is its job.",
      "The finding closes once the change is seen to work, not when someone promises it will.",
    ],
  },
  {
    title: "Evidence file",
    text: "Week 29. The page for one control, ready for the certification body's auditor.",
    scope: "5.18 Access rights",
    blocks: [
      {
        kind: "table",
        cols: ["Ref", "Record", "Owner", "Dated"],
        rows: [
          { ref: "EV-01", text: "Access control policy, approved", owner: "Chief operating officer", when: "Week\u00a07" },
          { ref: "EV-02", text: "Leaver checklists, signed", detail: "Closes GR-014", owner: "IT lead", when: "Weeks 9 to 28", flag: 1 },
          { ref: "EV-03", text: "Access reviews, with changes made", owner: "IT lead", when: "Weeks 14 and 27" },
          { ref: "EV-04", text: "Internal audit finding IA-03, closed", owner: "Operations lead", when: "Week\u00a026", flag: 2 },
          { ref: "EV-05", text: "Management review minutes", owner: "Chief operating officer", when: "Week\u00a027" },
        ],
      },
      { kind: "fields", fields: [{ label: "Contact for the auditor", value: "IT lead", flag: 3 }] },
    ],
    notes: [
      "The gap from week 3 now has twenty weeks of records behind it.",
      "The finding stays in the file. It shows that the system catches its own mistakes.",
      "One named person can open any of these records when the auditor asks.",
    ],
  },
];
