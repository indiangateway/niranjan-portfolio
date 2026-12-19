import { randomUUID } from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { bad, guard } from "@/lib/api";
import { UPLOAD_DIR } from "@/lib/store";

const EXT: Record<string, string> = {
  "image/jpeg": ".jpg", "image/png": ".png", "image/webp": ".webp", "image/avif": ".avif", "image/gif": ".gif",
  "video/mp4": ".mp4", "video/webm": ".webm", "video/quicktime": ".mov",
};
const MAX = 200 * 1024 * 1024;

export async function POST(req: Request) {
  const denied = await guard(); if (denied) return denied;
  const form = await req.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof File)) return bad("No file provided.");
  const ext = EXT[file.type];
  if (!ext) return bad("Unsupported type. Use JPG, PNG, WebP, AVIF, GIF, MP4, WebM or MOV.");
  if (file.size > MAX) return bad("File too large (max 200 MB).", 413);
  const name = `${randomUUID()}${ext}`;
  await fs.mkdir(UPLOAD_DIR, { recursive: true });
  await fs.writeFile(path.join(UPLOAD_DIR, name), Buffer.from(await file.arrayBuffer()));
  return NextResponse.json({ url: `/api/media/${name}`, kind: file.type.startsWith("video/") ? "video" : "image" });
}
