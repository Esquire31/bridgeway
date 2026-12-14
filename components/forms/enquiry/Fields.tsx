import type { ReactNode } from "react";

type FieldProps = { name: string; label: string; error?: string };

/* Label, control and the message shown under a missing or wrong answer. */
function Field({ name, label, error, children }: FieldProps & { children: ReactNode }) {
  return (
    <div className="field" data-invalid={error ? "true" : "false"}>
      <label htmlFor={name}>{label}</label>
      {children}
      <p className="error" aria-live="polite">{error ?? ""}</p>
    </div>
  );
}

export function TextField({ type = "text", autoComplete, ...field }: FieldProps & { type?: string; autoComplete: string }) {
  return (
    <Field {...field}>
      <input id={field.name} name={field.name} type={type} autoComplete={autoComplete} aria-invalid={!!field.error} />
    </Field>
  );
}

export function SelectField({ options, onChange, ...field }: FieldProps & { options: string[]; onChange?: (value: string) => void }) {
  return (
    <Field {...field}>
      <div className="select-wrap">
        <select id={field.name} name={field.name} aria-invalid={!!field.error} defaultValue="" onChange={(e) => onChange?.(e.target.value)}>
          <option value="">Select</option>
          {options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </div>
    </Field>
  );
}
