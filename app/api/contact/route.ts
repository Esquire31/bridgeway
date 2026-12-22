import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { INDUSTRIES, NOT_SURE, STANDARD_GROUPS, STANDARD_LABEL } from "@/content/enquiry";
import { EMAIL, MAX_LENGTH as MAX } from "@/lib/enquiry";

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

const CHOICES = [...STANDARD_GROUPS.flatMap((g) => g.choices.map((c) => c.value)), NOT_SURE.value];

/* Emails the enquiry to the inbox through Resend (settings: .env.example). True only once Resend has accepted it. */
async function send(enquiry: { standards: string[]; [field: string]: string | string[] }) {
  const { RESEND_API_KEY, ENQUIRY_TO, ENQUIRY_FROM } = process.env;
  if (!RESEND_API_KEY || !ENQUIRY_TO) {
    console.error("[enquiry] not sent: RESEND_API_KEY or ENQUIRY_TO is missing");
    return false;
  }
  const standards = enquiry.standards.map(STANDARD_LABEL).join(", ");
  const email = JSON.stringify({
    from: ENQUIRY_FROM || "Bridgeway website <onboarding@resend.dev>", // Resend's test sender: it only reaches the Resend account's own address
    to: ENQUIRY_TO,
    reply_to: enquiry.email,
    subject: `New enquiry: ${String(enquiry.company).replace(/\s+/g, " ").slice(0, 100)}, ${standards}`,
    text: [
      `Name: ${enquiry.name}`,
      `Email: ${enquiry.email}`,
      `Role: ${enquiry.role}`,
      "",
      `Company: ${enquiry.company}`,
      `Industry: ${enquiry.industry}`,
      `Size: ${enquiry.size}`,
      "",
      `Standards: ${standards}`,
      `Deadline: ${enquiry.deadline}`,
      `Readiness: ${enquiry.readiness}`,
      "",
      "Message:",
      enquiry.message || "None",
    ].join("\n"),
  });
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
        // The same enquiry sent again within a day (a retry after a timeout) arrives once.
        "Idempotency-Key": createHash("sha256").update(email).digest("hex"),
      },
      body: email,
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) console.error("[enquiry] not sent: Resend answered", res.status, (await res.json().catch(() => null))?.name);
    return res.ok;
  } catch (e) {
    console.error("[enquiry] not sent:", e instanceof Error ? e.name : "unknown error");
    return false;
  }
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  // Honeypot: real people never fill this field.
  if (str(body.trap)) return NextResponse.json({ ok: true });

  const standards = Array.isArray(body.standards) ? CHOICES.filter((c) => (body.standards as unknown[]).includes(c)) : [];
  const fields = Object.fromEntries(["company", "industry", "size", "role", "deadline", "readiness", "name", "email", "message"].map((k) => [k, str(body[k])]));
  const { message, ...required } = fields;
  const valid =
    standards.length > 0 &&
    Object.values(required).every((v) => v.length > 0 && v.length <= MAX) &&
    EMAIL.test(fields.email) &&
    message.length <= MAX;

  if (!valid) return NextResponse.json({ ok: false }, { status: 422 });

  if (!(await send({ ...fields, standards }))) return NextResponse.json({ ok: false }, { status: 502 });

  // Log the shape of the enquiry only, never the personal fields.
  console.info("[enquiry]", { standards: standards.length, industry: INDUSTRIES.includes(fields.industry) ? fields.industry : "Other", size: fields.size, deadline: fields.deadline, readiness: fields.readiness });

  return NextResponse.json({ ok: true });
}
