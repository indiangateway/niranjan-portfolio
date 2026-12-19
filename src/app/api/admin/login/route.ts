import { NextResponse } from "next/server";
import { adminConfigured, COOKIE, makeToken, passwordOk, TOKEN_TTL } from "@/lib/auth";

const fails = new Map<string, { n: number; t: number }>();

export async function POST(req: Request) {
  if (!adminConfigured()) return NextResponse.json({ error: "ADMIN_PASSWORD is not set on the server." }, { status: 503 });
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "local";
  const f = fails.get(ip);
  if (f && f.n >= 5 && Date.now() - f.t < 15 * 60_000) return NextResponse.json({ error: "Too many attempts. Try again in 15 minutes." }, { status: 429 });

  const { password } = (await req.json().catch(() => ({}))) as { password?: string };
  if (!passwordOk(String(password ?? ""))) {
    fails.set(ip, { n: (f && Date.now() - f.t < 15 * 60_000 ? f.n : 0) + 1, t: Date.now() });
    return NextResponse.json({ error: "Wrong password." }, { status: 401 });
  }
  fails.delete(ip);
  const secure = new URL(req.url).protocol === "https:" || req.headers.get("x-forwarded-proto") === "https";
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE, makeToken(), { httpOnly: true, sameSite: "strict", secure, path: "/", maxAge: TOKEN_TTL });
  return res;
}
