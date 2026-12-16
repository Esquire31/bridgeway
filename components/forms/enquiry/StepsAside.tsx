import { REPLY, STEPS } from "@/content/enquiry";
import { CONTACT_ADDRESS, CONTACT_EMAIL, CONTACT_HOURS, CONTACT_PERSON, CONTACT_PHONE, PHONE_HREF } from "@/content/navigation";

/* The numbered list of form steps beside the form, marking done and current steps. On phones the list collapses to one
   line ("Step 2 of 4") so the form starts near the top of the screen. */
export function StepsAside({ step, done }: { step: number; done: boolean }) {
  return (
    <aside className="contact-aside" aria-label="Steps">
      <ol aria-label="Form steps">
        {STEPS.map((label, i) => (
          <li
            key={label}
            className={done || i < step ? "is-done" : i === step ? "is-current" : undefined}
            aria-current={!done && i === step ? "step" : undefined}
          >
            <span className="n">{i + 1}</span>
            <span>{label}</span>
          </li>
        ))}
      </ol>
      <p className="contact-aside__now" aria-hidden="true">
        {done ? "Sent" : <>Step {step + 1} of {STEPS.length}<span>{STEPS[step]}</span></>}
      </p>
      <p className="contact-aside__note">
        Your enquiry goes to {CONTACT_PERSON}, who replies within {REPLY.within}.
      </p>
      <address className="contact-aside__note">
        Prefer to talk? Call <a href={PHONE_HREF}>{CONTACT_PHONE}</a>, {CONTACT_HOURS}, or write to{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        <br />
        {CONTACT_ADDRESS}
      </address>
      <p className="contact-aside__note">
        Bridgeway does not certify organisations. Accredited certification bodies issue certificates. We prepare you for their audit.
      </p>
    </aside>
  );
}
