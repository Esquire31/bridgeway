import { NextResponse } from "next/server";
import { INDUSTRIES } from "@/content/enquiry";
import { EMAIL } from "@/lib/enquiry";

const MAX = 2000;

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

// shortcut: enquiries are validated and logged (no personal data), not emailed or stored; wire a mail provider or CRM before launch.
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  // Honeypot: real people never fill this field.
  if (str(body.website)) return NextResponse.json({ ok: true });

  const standards = Array.isArray(body.standards) ? body.standards.filter((s): s is string => typeof s === "string") : [];
  const required = ["company", "industry", "size", "role", "deadline", "readiness", "name"].map((k) => str(body[k]));
  const email = str(body.email);
  const valid =
    standards.length > 0 &&
    required.every((v) => v.length > 0 && v.length <= MAX) &&
    EMAIL.test(email) &&
    str(body.message).length <= MAX;

  if (!valid) return NextResponse.json({ ok: false }, { status: 422 });

  // Log the shape of the enquiry only, never the personal fields.
  console.info("[enquiry]", { standards: standards.length, industry: INDUSTRIES.includes(str(body.industry)) ? str(body.industry) : "Other", size: str(body.size), deadline: str(body.deadline), readiness: str(body.readiness) });

  return NextResponse.json({ ok: true });
}
