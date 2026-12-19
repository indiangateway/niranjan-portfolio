import { NextResponse } from "next/server";
import { guard } from "@/lib/api";
import { messagesDb } from "@/lib/store";

export async function GET() { const d = await guard(); if (d) return d; return NextResponse.json(await messagesDb.list()); }
