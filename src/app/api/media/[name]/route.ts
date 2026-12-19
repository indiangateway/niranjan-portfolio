import { createReadStream } from "node:fs";
import fs from "node:fs/promises";
import path from "node:path";
import { Readable } from "node:stream";
import { UPLOAD_DIR } from "@/lib/store";

const TYPES: Record<string, string> = { ".jpg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".avif": "image/avif", ".gif": "image/gif", ".mp4": "video/mp4", ".webm": "video/webm", ".mov": "video/quicktime" };

/** Serves uploaded media with HTTP Range support (needed for video seeking). */
export async function GET(req: Request, ctx: { params: Promise<{ name: string }> }) {
  const { name } = await ctx.params;
  const type = TYPES[path.extname(name).toLowerCase()];
  if (!/^[\w-]+\.\w+$/.test(name) || !type) return new Response("Not found", { status: 404 });
  const file = path.join(UPLOAD_DIR, name);
  let size: number;
  try { size = (await fs.stat(file)).size; } catch { return new Response("Not found", { status: 404 }); }

  const headers: Record<string, string> = { "Content-Type": type, "Accept-Ranges": "bytes", "Cache-Control": "public, max-age=31536000, immutable", "X-Content-Type-Options": "nosniff" };
  const m = /bytes=(\d*)-(\d*)/.exec(req.headers.get("range") ?? "");
  if (m) {
    let start = m[1] ? parseInt(m[1]) : size - parseInt(m[2] || "0");
    const end = m[1] && m[2] ? Math.min(parseInt(m[2]), size - 1) : size - 1;
    if (start < 0) start = 0;
    if (start > end || start >= size) return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${size}` } });
    return new Response(Readable.toWeb(createReadStream(file, { start, end })) as ReadableStream, {
      status: 206, headers: { ...headers, "Content-Range": `bytes ${start}-${end}/${size}`, "Content-Length": String(end - start + 1) },
    });
  }
  return new Response(Readable.toWeb(createReadStream(file)) as ReadableStream, { headers: { ...headers, "Content-Length": String(size) } });
}
