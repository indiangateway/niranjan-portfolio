import { NextResponse } from "next/server";
import { isAuthed } from "./auth";

export const unauthorized = () => NextResponse.json({ error: "Unauthorized" }, { status: 401 });
export const bad = (error: string, status = 400) => NextResponse.json({ error }, { status });

export async function guard(): Promise<NextResponse | null> {
  return (await isAuthed()) ? null : unauthorized();
}

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
/** Only same-site media paths or http(s) URLs — blocks javascript:/data: URLs. */
export const safeUrl = (v: unknown) => {
  const s = str(v, 2000);
  return /^(\/(api\/media|projects|logos)\/[\w./-]+|https?:\/\/[^\s]+)$/.test(s) ? s : "";
};
export { str };
