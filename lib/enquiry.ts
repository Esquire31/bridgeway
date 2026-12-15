/* Enquiry validation shared by the form (browser) and /api/contact (server). */
export const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
/* The longest answer accepted; the fields stop typing at it and the server rejects anything longer. */
export const MAX_LENGTH = 2000;

export type EnquiryErrors = Partial<Record<"standard" | "company" | "industry" | "industryOther" | "size" | "role" | "deadline" | "readiness" | "name" | "email", string>>;

/* The fields each step checks, with the message shown under a missing or wrong answer. */
export function validateStep(step: number, data: FormData): EnquiryErrors {
  const v = (k: string) => String(data.get(k) ?? "").trim();
  const errors: EnquiryErrors = {};
  if (step === 0 && data.getAll("standard").length === 0) errors.standard = "Choose at least one standard.";
  if (step === 1) {
    if (!v("company")) errors.company = "Enter your company name.";
    if (!v("industry")) errors.industry = "Choose your industry.";
    else if (v("industry") === "Other" && !v("industryOther")) errors.industryOther = "Enter your industry.";
    if (!v("size")) errors.size = "Choose a company size.";
  }
  if (step === 2) {
    if (!v("deadline")) errors.deadline = "Choose a timeframe.";
    if (!v("readiness")) errors.readiness = "Choose the option closest to today.";
  }
  if (step === 3) {
    if (!v("name")) errors.name = "Enter your name.";
    if (!v("email")) errors.email = "Enter your work email.";
    else if (!EMAIL.test(v("email"))) errors.email = "Enter an email address we can reply to.";
    if (!v("role")) errors.role = "Choose your role.";
  }
  return errors;
}
