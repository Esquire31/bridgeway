import { STEPS } from "@/content/enquiry";

/* The numbered list of form steps beside the form, marking done and current steps. */
export function StepsAside({ step, done }: { step: number; done: boolean }) {
  return (
    <aside className="contact-aside" aria-label="Steps">
      <ol aria-label="Form steps">
        {STEPS.map((label, i) => (
          <li key={label} className={done || i < step ? "is-done" : i === step ? "is-current" : undefined}>
            <span className="n">{i + 1}</span>
            <span>{label}</span>
          </li>
        ))}
      </ol>
      <p className="footer__disclaimer" style={{ color: "var(--ink-soft)", fontSize: ".95rem", margin: 0, maxWidth: "40ch" }}>
        Bridgeway does not certify organisations. Accredited certification bodies issue certificates. We prepare you for their audit.
      </p>
    </aside>
  );
}
