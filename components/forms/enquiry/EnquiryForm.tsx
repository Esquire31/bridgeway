"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { DEADLINES, INDUSTRIES, READINESS, ROLES, SIZES, STANDARD_CHOICES, STEPS } from "@/content/enquiry";
import { validateStep, type EnquiryErrors } from "@/lib/enquiry";
import { EnquiryDone } from "./EnquiryDone";
import { SelectField, TextField } from "./Fields";
import { StepsAside } from "./StepsAside";

export function EnquiryForm() {
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [industry, setIndustry] = useState("");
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
    const firstKey = Object.keys(found)[0];
    if (firstKey) {
      form.current.querySelector<HTMLElement>(`[name="${firstKey}"]`)?.focus();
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
          industry: industry === "Other" ? data.get("industryOther") : industry,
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

  if (status === "done") {
    return (
      <>
        <StepsAside step={step} done />
        <EnquiryDone />
      </>
    );
  }

  const stepClass = (i: number) => `step${step === i ? " is-active" : ""}`;
  const back = (
    <button type="button" className="btn btn--ghost" onClick={() => go(step - 1)}>Back</button>
  );
  const proceed = (
    <button type="button" className="btn" onClick={next}>
      Continue <ArrowIcon />
    </button>
  );

  return (
    <>
      <StepsAside step={step} done={false} />
      <form className="form-card" id="enquiry" noValidate aria-label="Enquiry form" ref={form} onSubmit={submit}>
        <div className="progress" aria-hidden="true">
          <i style={{ width: `${((step + 1) / STEPS.length) * 100}%` }} />
        </div>

        <div className="form-body">
          <fieldset className={stepClass(0)}>
            <legend>Which standards are in scope?</legend>
            <p className="hint">Choose everything you need. You can change this later.</p>
            <div className="choices">
              {STANDARD_CHOICES.map((s) => (
                <label className="choice" key={s.value}>
                  <input type="checkbox" name="standard" value={s.value} />
                  <span>{s.label}</span>
                </label>
              ))}
            </div>
            <p className="error group-error" aria-live="polite" style={{ color: "var(--error)", fontSize: ".88rem", minHeight: "1.2em", margin: "12px 0 0" }}>
              {errors.standard ?? ""}
            </p>
            <div className="form-actions">
              <span />
              {proceed}
            </div>
          </fieldset>

          <fieldset className={stepClass(1)}>
            <legend>Tell us about your company.</legend>
            <p className="hint">Used to scope the work. We never share it.</p>
            <TextField name="company" label="Company name" autoComplete="organization" error={errors.company} />
            <div className="field-row">
              <SelectField name="industry" label="Industry" options={INDUSTRIES} error={errors.industry} onChange={setIndustry} />
              <SelectField name="size" label="Company size" options={SIZES} error={errors.size} />
            </div>
            {industry === "Other" && <TextField name="industryOther" label="Your industry" autoComplete="off" error={errors.industryOther} />}
            <div className="form-actions">
              {back}
              {proceed}
            </div>
          </fieldset>

          <fieldset className={stepClass(2)}>
            <legend>Where are you, and when is the deadline?</legend>
            <p className="hint">A rough answer is fine. We will test it in the conversation.</p>
            <SelectField name="deadline" label="When do you need certification?" options={DEADLINES} error={errors.deadline} />
            <SelectField name="readiness" label="Where do you stand today?" options={READINESS} error={errors.readiness} />
            <div className="form-actions">
              {back}
              {proceed}
            </div>
          </fieldset>

          <fieldset className={stepClass(3)}>
            <legend>Who should we reply to?</legend>
            <p className="hint">
              We use these details only to reply to this enquiry. Read our <TransitionLink href="/privacy">privacy policy</TransitionLink>.
            </p>
            <div className="field-row">
              <TextField name="name" label="Your name" autoComplete="name" error={errors.name} />
              <TextField name="email" label="Work email" type="email" autoComplete="email" error={errors.email} />
            </div>
            <SelectField name="role" label="Your role" options={ROLES} error={errors.role} />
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
              {back}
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
