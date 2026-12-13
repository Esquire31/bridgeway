"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowIcon } from "./ArrowIcon";
import { TransitionLink } from "./TransitionLink";

const STEPS = ["Standards in scope", "Your company", "Readiness and deadline", "How to reach you"];

const STANDARDS = [
  { value: "27001", label: "ISO/IEC 27001" },
  { value: "9001", label: "ISO 9001" },
  { value: "14001", label: "ISO 14001" },
  { value: "45001", label: "ISO 45001" },
  { value: "42001", label: "ISO/IEC 42001" },
  { value: "27701", label: "ISO/IEC 27701" },
  { value: "22301", label: "ISO 22301" },
  { value: "13485", label: "ISO 13485" },
  { value: "20000-1", label: "ISO/IEC 20000-1" },
  { value: "other", label: "Not sure yet" },
];

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Errors = Partial<Record<"standard" | "company" | "size" | "role" | "deadline" | "readiness" | "name" | "email", string>>;

/* The fields each step checks, with the message shown under a missing or wrong answer. */
function validateStep(step: number, data: FormData): Errors {
  const v = (k: string) => String(data.get(k) ?? "").trim();
  const errors: Errors = {};
  if (step === 0 && data.getAll("standard").length === 0) errors.standard = "Choose at least one standard.";
  if (step === 1) {
    if (!v("company")) errors.company = "Enter your company name.";
    if (!v("size")) errors.size = "Choose a company size.";
    if (!v("role")) errors.role = "Choose your role.";
  }
  if (step === 2) {
    if (!v("deadline")) errors.deadline = "Choose a timeframe.";
    if (!v("readiness")) errors.readiness = "Choose the option closest to today.";
  }
  if (step === 3) {
    if (!v("name")) errors.name = "Enter your name.";
    if (!v("email")) errors.email = "Enter your work email.";
    else if (!EMAIL.test(v("email"))) errors.email = "Enter an email address we can reply to.";
  }
  return errors;
}

export function EnquiryForm() {
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const form = useRef<HTMLFormElement>(null);
  const moveFocus = useRef(false);
  const last = STEPS.length - 1;

  // Focus the first field of a step only after the user moves between steps, never on page load.
  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    form.current?.querySelector<HTMLElement>(".step.is-active input, .step.is-active select, .step.is-active textarea")?.focus({ preventScroll: true });
  }, [step]);

  const go = (next: number) => {
    moveFocus.current = true;
    setErrors({});
    setStep(next);
  };

  /* Checks the current step; returns true when it may move on. Focus goes to the first wrong field. */
  const check = (): boolean => {
    if (!form.current) return false;
    const found = validateStep(step, new FormData(form.current));
    setErrors(found);
    const firstKey = (Object.keys(found) as (keyof Errors)[])[0];
    if (firstKey) {
      const el = form.current.querySelector<HTMLElement>(`[name="${firstKey === "standard" ? "standard" : firstKey}"]`);
      el?.focus();
      return false;
    }
    return true;
  };

  const next = () => {
    if (check() && step < last) go(step + 1);
  };

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Enter on an earlier step must not send the enquiry: only the last step submits.
    if (step < last) {
      next();
      return;
    }
    if (!check() || !form.current) return;
    const data = new FormData(form.current);
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          standards: data.getAll("standard"),
          company: data.get("company"),
          size: data.get("size"),
          role: data.get("role"),
          deadline: data.get("deadline"),
          readiness: data.get("readiness"),
          name: data.get("name"),
          email: data.get("email"),
          message: data.get("message"),
          website: data.get("website"), // honeypot: hidden from people
        }),
      });
      setStatus(res.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  };

  const fieldError = (key: keyof Errors) => errors[key] ?? "";
  const invalid = (key: keyof Errors) => (errors[key] ? "true" : "false");

  const done = status === "done";
  const aside = (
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

  if (done) {
    return (
      <>
      {aside}
      <form className="form-card" id="enquiry" aria-label="Enquiry form">
        <div className="form-done is-active" role="status" aria-live="polite">
          <div className="check" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          </div>
          <h2 className="display h2" style={{ fontSize: "clamp(2.4rem,4.4vw,4rem)" }}>
            Thank you. <em>Your path</em> starts here.
          </h2>
          <p className="lead" style={{ marginTop: 20 }}>
            We have your details. In the conversation we will confirm scope, owners and the first checkpoint.
          </p>
        </div>
      </form>
      </>
    );
  }

  return (
    <>
    {aside}
    <form className="form-card" id="enquiry" noValidate aria-label="Enquiry form" ref={form} onSubmit={submit}>
      <div className="progress" aria-hidden="true">
        <i style={{ width: `${((step + 1) / STEPS.length) * 100}%` }} />
      </div>

      <div className="form-body">
        <fieldset className={`step${step === 0 ? " is-active" : ""}`}>
          <legend>Which standards are in scope?</legend>
          <p className="hint">Choose everything you need. You can change this later.</p>
          <div className="choices">
            {STANDARDS.map((s) => (
              <label className="choice" key={s.value}>
                <input type="checkbox" name="standard" value={s.value} />
                <span>{s.label}</span>
              </label>
            ))}
          </div>
          <p className="error group-error" aria-live="polite" style={{ color: "var(--error)", fontSize: ".88rem", minHeight: "1.2em", margin: "12px 0 0" }}>
            {fieldError("standard")}
          </p>
          <div className="form-actions">
            <span />
            <button type="button" className="btn" onClick={next}>
              Continue <ArrowIcon />
            </button>
          </div>
        </fieldset>

        <fieldset className={`step${step === 1 ? " is-active" : ""}`}>
          <legend>Tell us about your company.</legend>
          <p className="hint">Used to scope the work. We never share it.</p>
          <div className="field" data-invalid={invalid("company")}>
            <label htmlFor="company">Company name</label>
            <input id="company" name="company" type="text" autoComplete="organization" aria-invalid={!!errors.company} />
            <p className="error" aria-live="polite">{fieldError("company")}</p>
          </div>
          <div className="field-row">
            <div className="field" data-invalid={invalid("size")}>
              <label htmlFor="size">Company size</label>
              <div className="select-wrap">
                <select id="size" name="size" aria-invalid={!!errors.size} defaultValue="">
                  <option value="">Select</option>
                  <option>1 to 50 people</option>
                  <option>51 to 250 people</option>
                  <option>251 to 1,000 people</option>
                  <option>More than 1,000 people</option>
                </select>
              </div>
              <p className="error" aria-live="polite">{fieldError("size")}</p>
            </div>
            <div className="field" data-invalid={invalid("role")}>
              <label htmlFor="role">Your role</label>
              <div className="select-wrap">
                <select id="role" name="role" aria-invalid={!!errors.role} defaultValue="">
                  <option value="">Select</option>
                  <option>Founder or COO</option>
                  <option>Security lead</option>
                  <option>Quality lead</option>
                  <option>Compliance lead</option>
                  <option>IT lead</option>
                  <option>Other</option>
                </select>
              </div>
              <p className="error" aria-live="polite">{fieldError("role")}</p>
            </div>
          </div>
          <div className="form-actions">
            <button type="button" className="btn btn--ghost" onClick={() => go(step - 1)}>Back</button>
            <button type="button" className="btn" onClick={next}>
              Continue <ArrowIcon />
            </button>
          </div>
        </fieldset>

        <fieldset className={`step${step === 2 ? " is-active" : ""}`}>
          <legend>Where are you, and when is the deadline?</legend>
          <p className="hint">A rough answer is fine. We will test it in the conversation.</p>
          <div className="field" data-invalid={invalid("deadline")}>
            <label htmlFor="deadline">When do you need certification?</label>
            <div className="select-wrap">
              <select id="deadline" name="deadline" aria-invalid={!!errors.deadline} defaultValue="">
                <option value="">Select</option>
                <option>Within 3 months</option>
                <option>3 to 6 months</option>
                <option>6 to 12 months</option>
                <option>No date yet</option>
              </select>
            </div>
            <p className="error" aria-live="polite">{fieldError("deadline")}</p>
          </div>
          <div className="field" data-invalid={invalid("readiness")}>
            <label htmlFor="readiness">Where do you stand today?</label>
            <div className="select-wrap">
              <select id="readiness" name="readiness" aria-invalid={!!errors.readiness} defaultValue="">
                <option value="">Select</option>
                <option>Starting from little or nothing</option>
                <option>Some policies in place</option>
                <option>Documented, but not yet run</option>
                <option>Running, and need audit preparation</option>
              </select>
            </div>
            <p className="error" aria-live="polite">{fieldError("readiness")}</p>
          </div>
          <div className="form-actions">
            <button type="button" className="btn btn--ghost" onClick={() => go(step - 1)}>Back</button>
            <button type="button" className="btn" onClick={next}>
              Continue <ArrowIcon />
            </button>
          </div>
        </fieldset>

        <fieldset className={`step${step === 3 ? " is-active" : ""}`}>
          <legend>How can we reach you?</legend>
          <p className="hint">
            We use these details only to reply to this enquiry. Read our <TransitionLink href="/privacy">privacy policy</TransitionLink>.
          </p>
          <div className="field-row">
            <div className="field" data-invalid={invalid("name")}>
              <label htmlFor="name">Your name</label>
              <input id="name" name="name" type="text" autoComplete="name" aria-invalid={!!errors.name} />
              <p className="error" aria-live="polite">{fieldError("name")}</p>
            </div>
            <div className="field" data-invalid={invalid("email")}>
              <label htmlFor="email">Work email</label>
              <input id="email" name="email" type="email" autoComplete="email" aria-invalid={!!errors.email} />
              <p className="error" aria-live="polite">{fieldError("email")}</p>
            </div>
          </div>
          <div className="field">
            <label htmlFor="message">
              Anything we should know? <span style={{ fontWeight: 400, color: "var(--ink-soft)" }}>(optional)</span>
            </label>
            <textarea id="message" name="message" rows={4} />
          </div>
          {/* Honeypot: real people never see or fill this field. */}
          <div aria-hidden="true" style={{ position: "absolute", left: "-10000px" }}>
            <label htmlFor="website">Website</label>
            <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
          </div>
          <div className="form-actions">
            <button type="button" className="btn btn--ghost" onClick={() => go(step - 1)}>Back</button>
            <button type="submit" className="btn" disabled={status === "sending"}>
              {status === "sending" ? "Sending" : "Send enquiry"} <ArrowIcon />
            </button>
          </div>
          {status === "error" && (
            <p className="error" role="alert" style={{ marginTop: 12 }}>
              The enquiry did not send. Check your details and try again.
            </p>
          )}
        </fieldset>
      </div>
    </form>
    </>
  );
}
