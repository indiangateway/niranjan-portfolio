import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const COOKIE = "nk_admin";
const TTL = 60 * 60 * 24 * 7;

const secret = () => process.env.ADMIN_SECRET || `nk::${process.env.ADMIN_PASSWORD ?? ""}`;
const sign = (p: string) => createHmac("sha256", secret()).update(p).digest("base64url");

export const adminConfigured = () => !!process.env.ADMIN_PASSWORD;

export function passwordOk(input: string) {
  const a = Buffer.from(input), b = Buffer.from(process.env.ADMIN_PASSWORD ?? "");
  return b.length > 0 && a.length === b.length && timingSafeEqual(a, b);
}
export function makeToken() {
  const exp = String(Math.floor(Date.now() / 1000) + TTL);
  return `${exp}.${sign(exp)}`;
}
export const TOKEN_TTL = TTL;

export async function isAuthed() {
  if (!adminConfigured()) return false;
  const t = (await cookies()).get(COOKIE)?.value;
  if (!t) return false;
  const [exp, sig] = t.split(".");
  if (!exp || !sig || Number(exp) < Date.now() / 1000) return false;
  const good = sign(exp);
  return sig.length === good.length && timingSafeEqual(Buffer.from(sig), Buffer.from(good));
}
