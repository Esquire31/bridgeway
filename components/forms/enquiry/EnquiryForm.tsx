"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { DEADLINES, INDUSTRIES, NOT_SURE, READINESS, ROLES, SIZES, STANDARD_GROUPS, STANDARD_LABEL, STEPS } from "@/content/enquiry";
import { CONTACT_EMAIL } from "@/content/navigation";
import { validateStep, type EnquiryErrors } from "@/lib/enquiry";
import { reduceMotion, ScrollTrigger } from "@/lib/gsap";
import { EnquiryDone } from "./EnquiryDone";
import { RadioField, SelectField, TextField } from "./Fields";
import { StepsAside } from "./StepsAside";

/* Answers survive a refresh for the life of the tab. Personal details (name, email, message) are never stored. */
const SAVE_KEY = "bridgeway-enquiry";
const NOT_SAVED = new Set(["name", "email", "message", "trap"]);

type Failure = "invalid" | "limited" | "unavailable";

export function EnquiryForm() {
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [industry, setIndustry] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | Failure>("idle");
  const [summary, setSummary] = useState<[string, string][]>([]);
  const form = useRef<HTMLFormElement>(null);
  const moveFocus = useRef(false);
  const last = STEPS.length - 1;

  // On load: restore this tab's saved answers, then tick a standard passed from the standards page (?standard=27001).
  useEffect(() => {
    const el = form.current;
    if (!el) return;
    try {
      const saved = JSON.parse(sessionStorage.getItem(SAVE_KEY) ?? "null") as { step: number; fields: [string, string][] } | null;
      if (saved) {
        for (const [name, value] of saved.fields) {
          // Checkbox and radio groups come back as several entries under one name; tick the matching box.
          const choice = el.querySelector<HTMLInputElement>(`input[name="${name}"][value="${CSS.escape(value)}"]:is([type=checkbox],[type=radio])`);
          const control = el.elements.namedItem(name);
          if (choice) choice.checked = true;
          else if (control instanceof HTMLInputElement || control instanceof HTMLSelectElement) control.value = value;
          if (name === "industry") setIndustry(value);
        }
        setStep(Math.min(saved.step, last));
      }
    } catch {
      sessionStorage.removeItem(SAVE_KEY);
    }
    const wanted = new URLSearchParams(window.location.search).get("standard");
    const box = [...el.querySelectorAll<HTMLInputElement>('input[name="standard"]')].find((b) => b.value === wanted);
    if (box) box.checked = true;
  }, [last]);

  const save = (atStep = step) => {
    if (!form.current) return;
    const fields = [...new FormData(form.current)].filter(([k]) => !NOT_SAVED.has(k)).map(([k, v]) => [k, String(v)]);
    sessionStorage.setItem(SAVE_KEY, JSON.stringify({ step: atStep, fields }));
  };

  // After a step change: bring the card's top into view below the fixed header, then move focus to the new question.
  useEffect(() => {
    ScrollTrigger.refresh(); // steps differ in height, which moves the footer and its reveals
    if (!moveFocus.current) return;
    moveFocus.current = false;
    const card = form.current;
    if (card && card.getBoundingClientRect().top < 96) card.scrollIntoView({ block: "start", behavior: reduceMotion() ? "auto" : "smooth" });
    card?.querySelector<HTMLElement>(".step.is-active legend")?.focus({ preventScroll: true });
  }, [step]);

  const go = (next: number) => {
    moveFocus.current = true;
    setErrors({});
    setStep(next);
    save(next);
  };

  /* Checks the current step; returns true when it may move on. Focus goes to the first wrong field; html's
     scroll-padding keeps it clear of the fixed header. */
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

  // Saves on every change, and clears the message of the field just answered, so its red cards and border go with it.
  const answered = (e: FormEvent<HTMLFormElement>) => {
    save();
    const name = (e.target as HTMLInputElement).name as keyof EnquiryErrors;
    if (errors[name]) setErrors(({ [name]: _, ...rest }) => rest);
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
    const industryValue = industry === "Other" ? String(data.get("industryOther") ?? "") : industry;
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          standards: data.getAll("standard"),
          company: data.get("company"),
          industry: industryValue,
          size: data.get("size"),
          role: data.get("role"),
          deadline: data.get("deadline"),
          readiness: data.get("readiness"),
          name: data.get("name"),
          email: data.get("email"),
          message: data.get("message"),
          trap: data.get("trap"), // honeypot: hidden from people
        }),
      });
      if (!res.ok) {
        setStatus(res.status === 422 || res.status === 400 ? "invalid" : res.status === 429 ? "limited" : "unavailable");
        return;
      }
      setSummary([
        ["Standards", data.getAll("standard").map((v) => STANDARD_LABEL(String(v))).join(", ")],
        ["Company", `${data.get("company")}, ${industryValue}, ${data.get("size")}`],
        ["Deadline", String(data.get("deadline"))],
        ["Reply to", String(data.get("email"))],
      ]);
      sessionStorage.removeItem(SAVE_KEY);
      setStatus("done");
    } catch {
      setStatus("unavailable");
    }
  };

  /* The enquiry as plain text for an email, when the form cannot send. Contact details stay in the visitor's own mail app. */
  const mailto = () => {
    const data = form.current ? new FormData(form.current) : new FormData();
    const body = [
      `Standards: ${data.getAll("standard").map((v) => STANDARD_LABEL(String(v))).join(", ")}`,
      `Company: ${data.get("company") ?? ""}`,
      `Deadline: ${data.get("deadline") ?? ""}`,
      `Readiness: ${data.get("readiness") ?? ""}`,
      `${data.get("message") ?? ""}`,
    ].join("\n");
    return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Certification enquiry")}&body=${encodeURIComponent(body)}`;
  };

  if (status === "done") {
    return (
      <>
        <StepsAside step={step} done />
        <EnquiryDone summary={summary} />
      </>
    );
  }

  // Step 1's error, attached to every box, so it is read with whichever box has focus.
  const standardError = errors.standard ? { "aria-invalid": true, "aria-describedby": "standard-error" } : {};
  const stepClass = (i: number) => `step${step === i ? " is-active" : ""}`;
  const legend = (i: number, text: string) => (
    <legend tabIndex={-1}><span className="sr-only">Step {i + 1} of {STEPS.length}: </span>{text}</legend>
  );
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
      <form className="form-card" id="enquiry" noValidate aria-label="Enquiry form" ref={form} onSubmit={submit} onChange={answered}>
        <div className="progress" aria-hidden="true">
          <i style={{ width: `${((step + 1) / STEPS.length) * 100}%` }} />
        </div>

        <div className="form-body">
          <fieldset className={stepClass(0)}>
            {legend(0, "Which standards are in scope?")}
            <p className="hint">Choose everything you need. You can change this later.</p>
            {/* Under the question, not under the last card: in view when focus lands on the first box. */}
            <p className="error group-error" id="standard-error">{errors.standard ?? ""}</p>
            {STANDARD_GROUPS.map((g) => (
              <div className="choice-group" key={g.title}>
                <p className="choice-group__title">{g.title}</p>
                <div className="choices">
                  {g.choices.map((s) => (
                    <label className="choice" key={s.value}>
                      <input type="checkbox" name="standard" value={s.value} {...standardError} />
                      <span><span className="choice__text">{s.label}<small>{s.code}</small></span></span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
            <div className="choices choice-group">
              <label className="choice">
                <input type="checkbox" name="standard" value={NOT_SURE.value} {...standardError} />
                <span><span className="choice__text">{NOT_SURE.label}<small>{NOT_SURE.code}</small></span></span>
              </label>
            </div>
            <div className="form-actions">
              <span />
              {proceed}
            </div>
          </fieldset>

          <fieldset className={stepClass(1)}>
            {legend(1, "Tell us about your company.")}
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
            {legend(2, "Where are you, and when is the deadline?")}
            <p className="hint">A rough answer is fine. We will test it in the conversation.</p>
            <RadioField name="deadline" label="When do you need certification?" options={DEADLINES} error={errors.deadline} />
            <RadioField name="readiness" label="Where do you stand today?" options={READINESS} error={errors.readiness} />
            <div className="form-actions">
              {back}
              {proceed}
            </div>
          </fieldset>

          <fieldset className={stepClass(3)}>
            {legend(3, "Who should we reply to?")}
            <p className="hint">
              We use these details only to reply to this enquiry. Read our <TransitionLink href="/privacy">privacy policy</TransitionLink>.
            </p>
            <div className="field-row">
              <TextField name="name" label="Your name" autoComplete="name" error={errors.name} />
              <TextField name="email" label="Work email" type="email" autoComplete="email" error={errors.email} />
            </div>
            <SelectField name="role" label="Your role" options={ROLES} error={errors.role} />
            <TextField name="message" label="Anything we should know? (optional)" autoComplete="off" multiline />
            {/* Honeypot: real people never see or fill this field. */}
            <div aria-hidden="true" style={{ position: "absolute", left: "-10000px" }}>
              <label htmlFor="trap">Leave this empty</label>
              <input id="trap" name="trap" type="text" tabIndex={-1} autoComplete="off" />
            </div>
            {status === "invalid" && (
              <p className="error form-failure" role="alert">
                Some answers did not come through as expected. Go back through the steps, check each answer and send again.
              </p>
            )}
            {(status === "unavailable" || status === "limited") && (
              <p className="error form-failure" role="alert">
                {status === "limited" // Vercel's rate limit on /api/contact (README)
                  ? "Several enquiries have just been sent from your connection. Your answers are still here: try again in ten minutes, or"
                  : "The enquiry could not be sent just now. Your answers are still here: try again in a minute, or"}{" "}
                <a href={mailto()}>email it to {CONTACT_EMAIL}</a> instead.
              </p>
            )}
            <div className="form-actions">
              {back}
              <button type="submit" className="btn" disabled={status === "sending"}>
                {status === "sending" ? "Sending" : "Send enquiry"} <ArrowIcon />
              </button>
            </div>
          </fieldset>
        </div>
      </form>
    </>
  );
}
