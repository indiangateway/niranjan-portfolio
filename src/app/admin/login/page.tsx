"use client";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

export default function LoginPage() {
  const router = useRouter();
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true); setErr("");
    const r = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password: pw }) });
    if (r.ok) { router.replace("/admin"); router.refresh(); return; }
    setErr((await r.json().catch(() => ({}))).error || "Login failed.");
    setBusy(false);
  }

  return (
    <main className="min-h-svh grid place-items-center p-5">
      <form onSubmit={submit} className="w-full max-w-sm rounded-3xl border border-line bg-card p-8 space-y-5">
        <p className="font-display text-3xl font-bold"><span className="text-accent">NK.</span> Admin</p>
        <div>
          <label htmlFor="pw" className="mb-2 block text-xs tracking-[0.2em] uppercase text-muted">Password</label>
          <input id="pw" type="password" autoFocus autoComplete="current-password" value={pw} onChange={(e) => setPw(e.target.value)}
            className="w-full min-h-12 rounded-xl border border-line bg-bg px-4 outline-none focus:border-accent" />
        </div>
        {err && <p role="alert" className="text-sm text-red-500">{err}</p>}
        <button disabled={busy || !pw} className="w-full min-h-12 rounded-full bg-accent text-accent-ink font-semibold tracking-widest text-sm disabled:opacity-60">{busy ? "…" : "LOG IN"}</button>
      </form>
    </main>
  );
}
