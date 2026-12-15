import type { ReactNode } from "react";
import { MAX_LENGTH } from "@/lib/enquiry";

type FieldProps = { name: string; label: string; error?: string };

/* Label, control and the message shown under a missing or wrong answer. The control points at the message with
   aria-describedby; focus moves to the first wrong field, so the message is read without a live region. */
function Field({ name, label, error, children }: FieldProps & { children: ReactNode }) {
  return (
    <div className="field" data-invalid={error ? "true" : "false"}>
      <label htmlFor={name}>{label}</label>
      {children}
      <p className="error" id={`${name}-error`}>{error ?? ""}</p>
    </div>
  );
}

const described = (name: string, error?: string) => ({ "aria-invalid": !!error, "aria-describedby": error ? `${name}-error` : undefined });

export function TextField({ type = "text", autoComplete, ...field }: FieldProps & { type?: string; autoComplete: string }) {
  return (
    <Field {...field}>
      <input id={field.name} name={field.name} type={type} autoComplete={autoComplete} maxLength={MAX_LENGTH} {...described(field.name, field.error)} />
    </Field>
  );
}

export function SelectField({ options, onChange, ...field }: FieldProps & { options: string[]; onChange?: (value: string) => void }) {
  return (
    <Field {...field}>
      <div className="select-wrap">
        <select id={field.name} name={field.name} defaultValue="" onChange={(e) => onChange?.(e.target.value)} {...described(field.name, field.error)}>
          <option value="">Select</option>
          {options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </div>
    </Field>
  );
}

/* A short single choice shown as tap cards (round marks: only one can be chosen). */
export function RadioField({ name, label, options, error }: FieldProps & { options: string[] }) {
  return (
    <fieldset className="field radio-field" data-invalid={error ? "true" : "false"} aria-describedby={error ? `${name}-error` : undefined}>
      <legend className="label">{label}</legend>
      <div className="choices">
        {options.map((o) => (
          <label className="choice choice--radio" key={o}>
            <input type="radio" name={name} value={o} aria-invalid={!!error} />
            <span>{o}</span>
          </label>
        ))}
      </div>
      <p className="error" id={`${name}-error`}>{error ?? ""}</p>
    </fieldset>
  );
}
