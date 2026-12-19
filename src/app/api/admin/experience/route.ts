import { NextResponse } from "next/server";
import { bad, guard } from "@/lib/api";
import { parseExperience } from "@/lib/parse";
import { experienceDb, listExperience } from "@/lib/store";

export async function GET() { const d = await guard(); if (d) return d; return NextResponse.json(await listExperience()); }
export async function POST(req: Request) {
  const d = await guard(); if (d) return d;
  const p = parseExperience(await req.json().catch(() => null));
  if ("error" in p) return bad(p.error);
  return NextResponse.json(await experienceDb.create(p.value), { status: 201 });
}
