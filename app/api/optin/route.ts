import { NextResponse } from "next/server";
import { CONSENT_TEXT } from "../../free-guide/consent";

// Opt-in intake. Validates explicit consent, then forwards the record to a webhook configured
// in OPTIN_WEBHOOK_URL (server env, never exposed to the browser). It does not send email or SMS itself.
// If OPTIN_WEBHOOK_URL is not set, it answers 503 and stores nothing, so a deployed page never
// silently drops a sign-up.

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "bad request" }, { status: 400 });
  }

  const name = String(body.name || "").trim().slice(0, 120);
  const email = String(body.email || "").trim().toLowerCase();
  if (!name) {
    return NextResponse.json({ error: "invalid name" }, { status: 400 });
  }
  if (!EMAIL.test(email) || email.length > 254) {
    return NextResponse.json({ error: "invalid email" }, { status: 400 });
  }
  if (body.consent !== true || body.consentText !== CONSENT_TEXT) {
    return NextResponse.json({ error: "consent required" }, { status: 400 });
  }

  const hook = process.env.OPTIN_WEBHOOK_URL?.trim();
  if (!hook) {
    return NextResponse.json({ error: "not configured" }, { status: 503 });
  }

  const record = {
    name,
    email,
    mobile: String(body.mobile || "").trim().slice(0, 32),
    company: String(body.company || "").trim().slice(0, 120),
    consent: true,
    consentText: CONSENT_TEXT,
    consentAt: new Date().toISOString(),
    page: "/free-guide",
    source: "rkv-optin",
  };

  try {
    const res = await fetch(hook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(record),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return NextResponse.json({ error: "upstream" }, { status: 502 });
  } catch {
    return NextResponse.json({ error: "upstream" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
