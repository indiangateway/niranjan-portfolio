import { NextResponse } from "next/server";
import { bad, guard } from "@/lib/api";
import { parseExperience } from "@/lib/parse";
import { experienceDb } from "@/lib/store";

type Ctx = { params: Promise<{ id: string }> };
export async function PUT(req: Request, { params }: Ctx) {
  const d = await guard(); if (d) return d;
  const p = parseExperience(await req.json().catch(() => null));
  if ("error" in p) return bad(p.error);
  const row = await experienceDb.update((await params).id, p.value);
  return row ? NextResponse.json(row) : bad("Not found", 404);
}
export async function DELETE(_: Request, { params }: Ctx) {
  const d = await guard(); if (d) return d;
  return (await experienceDb.remove((await params).id)) ? NextResponse.json({ ok: true }) : bad("Not found", 404);
}
