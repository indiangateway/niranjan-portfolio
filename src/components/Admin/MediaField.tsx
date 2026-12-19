"use client";
import { useState } from "react";
import { useFeedback } from "./feedback";
import { uploadFile } from "./upload";

/** File upload + optional URL paste for an image or video field. */
export function MediaField({ label, kind, value, onChange, allowUrl }: { label: string; kind: "image" | "video"; value: string; onChange: (v: string) => void; allowUrl?: boolean }) {
  const { toast } = useFeedback();
  const [pct, setPct] = useState<number | null>(null);
  const [err, setErr] = useState("");
  const isVideoFile = kind === "video" && /\/api\/media\/.+\.(mp4|webm|mov)$/.test(value);

  async function pick(f: File | undefined) {
    if (!f) return;
    setErr(""); setPct(0);
    try { onChange(await uploadFile(f, setPct)); toast(`${kind === "image" ? "Image" : "Video"} uploaded`); } catch (e) { const m = e instanceof Error ? e.message : "Upload failed"; setErr(m); toast(m, "error"); }
    setPct(null);
  }

  return (
    <div>
      <span className="mb-2 block text-xs tracking-[0.2em] uppercase text-muted">{label}</span>
      <div className="flex flex-wrap items-center gap-3">
        <label className="cursor-pointer rounded-full border border-line px-4 py-2.5 text-sm hover:border-accent min-h-11 inline-flex items-center">
          {pct !== null ? `Uploading ${pct}%` : `Upload ${kind}`}
          <input type="file" className="sr-only" disabled={pct !== null} accept={kind === "image" ? "image/*" : "video/mp4,video/webm,video/quicktime"} onChange={(e) => { pick(e.target.files?.[0]); e.target.value = ""; }} />
        </label>
        {value && <button type="button" onClick={() => onChange("")} className="text-sm text-red-500 hover:underline">Remove</button>}
      </div>
      {pct !== null && <div className="mt-2 h-1 rounded bg-line"><div className="h-full rounded bg-accent" style={{ width: `${pct}%` }} /></div>}
      {allowUrl && <input value={isVideoFile ? "" : value} onChange={(e) => onChange(e.target.value)} placeholder="…or paste a YouTube / Vimeo / .mp4 URL" className="mt-3 w-full min-h-11 rounded-xl border border-line bg-bg px-4 text-sm outline-none focus:border-accent" />}
      {value && kind === "image" && /* eslint-disable-next-line @next/next/no-img-element */ <img src={value} alt="Preview" className="mt-3 h-32 rounded-xl border border-line object-cover" />}
      {value && isVideoFile && <video src={value} controls className="mt-3 h-40 rounded-xl border border-line" />}
      {err && <p role="alert" className="mt-2 text-sm text-red-500">{err}</p>}
    </div>
  );
}
