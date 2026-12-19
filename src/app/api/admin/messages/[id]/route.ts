import { NextResponse } from "next/server";
import { bad, guard } from "@/lib/api";
import { messagesDb } from "@/lib/store";

type Ctx = { params: Promise<{ id: string }> };
export async function PATCH(req: Request, { params }: Ctx) {
  const d = await guard(); if (d) return d;
  const { read } = (await req.json().catch(() => ({}))) as { read?: boolean };
  const row = await messagesDb.update((await params).id, { read: !!read });
  return row ? NextResponse.json(row) : bad("Not found", 404);
}
export async function DELETE(_: Request, { params }: Ctx) {
  const d = await guard(); if (d) return d;
  return (await messagesDb.remove((await params).id)) ? NextResponse.json({ ok: true }) : bad("Not found", 404);
}
