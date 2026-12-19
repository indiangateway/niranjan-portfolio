import { NextResponse } from "next/server";
import { bad, guard } from "@/lib/api";
import { parseProject } from "@/lib/parse";
import { projectsDb } from "@/lib/store";

export async function GET() { const d = await guard(); if (d) return d; return NextResponse.json(await projectsDb.list()); }
export async function POST(req: Request) {
  const d = await guard(); if (d) return d;
  const p = parseProject(await req.json().catch(() => null));
  if ("error" in p) return bad(p.error);
  return NextResponse.json(await projectsDb.create(p.value), { status: 201 });
}
