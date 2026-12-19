import { NextResponse } from "next/server";
import { messagesDb } from "@/lib/store";
import { validateContact } from "@/lib/validation";

const hits = new Map<string, number[]>();

/**
 * Saves each message to the admin inbox (/admin → Messages). If CONTACT_WEBHOOK_URL is set,
 * it is also forwarded there (best effort). Success is only returned once the message is stored.
 */
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Invalid JSON" }, { status: 400 }); }
  if (body.website) return NextResponse.json({ ok: true }); // honeypot

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "local";
  const recent = (hits.get(ip) ?? []).filter((t) => Date.now() - t < 10 * 60_000);
  if (recent.length >= 5) return NextResponse.json({ error: "Too many messages. Please try again later." }, { status: 429 });

  const values = {
    name: String(body.name ?? "").trim(), email: String(body.email ?? "").trim(),
    subject: String(body.subject ?? "").trim(), message: String(body.message ?? "").trim(),
  };
  const errors = validateContact(values);
  if (Object.keys(errors).length) return NextResponse.json({ error: "Validation failed", errors }, { status: 422 });

  try {
    await messagesDb.create({ ...values, createdAt: new Date().toISOString(), read: false });
  } catch {
    return NextResponse.json({ error: "Could not save your message. Please try again later." }, { status: 500 });
  }
  hits.set(ip, [...recent, Date.now()]);

  const hook = process.env.CONTACT_WEBHOOK_URL;
  if (hook) {
    fetch(hook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) }).catch(() => {});
  }
  return NextResponse.json({ ok: true });
}
