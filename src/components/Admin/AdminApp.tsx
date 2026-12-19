"use client";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import { categories, type Project } from "@/data/projects";
import type { ExperienceItem } from "@/data/experience";
import { MediaField } from "./MediaField";
import { FeedbackProvider, useFeedback } from "./feedback";
import { api } from "./upload";

interface Msg { id: string; name: string; email: string; subject: string; message: string; createdAt: string; read: boolean }
type Tab = "projects" | "experience" | "messages";

const input = "w-full min-h-11 rounded-xl border border-line bg-bg px-4 py-2.5 outline-none focus:border-accent";
const btn = "rounded-full px-5 min-h-11 text-sm font-semibold tracking-wider transition";
const primary = `${btn} bg-accent text-accent-ink hover:opacity-90 disabled:opacity-60`;
const ghost = `${btn} border border-line hover:border-accent`;

function Field({ label, children }: { label: string; children: ReactNode }) {
  return <label className="block"><span className="mb-2 block text-xs tracking-[0.2em] uppercase text-muted">{label}</span>{children}</label>;
}

export function AdminApp() {
  return <FeedbackProvider><AdminShell /></FeedbackProvider>;
}

function AdminShell() {
  const [tab, setTab] = useState<Tab>("projects");
  const [unread, setUnread] = useState(0);
  const logout = async () => { await api("/api/admin/logout", "POST"); location.href = "/admin/login"; };

  return (
    <div className="mx-auto max-w-5xl p-4 md:p-8">
      <header className="flex flex-wrap items-center justify-between gap-3 mb-8">
        <h1 className="font-display text-2xl md:text-3xl font-bold"><span className="text-accent">NK.</span> Admin Panel</h1>
        <div className="flex gap-2"><a href="/" target="_blank" className={ghost + " inline-flex items-center"}>View site ↗</a><button onClick={logout} className={ghost}>Log out</button></div>
      </header>
      <div role="tablist" className="mb-8 flex gap-2 border-b border-line">
        {(["projects", "experience", "messages"] as Tab[]).map((t) => (
          <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={`px-4 py-3 text-sm font-semibold capitalize border-b-2 -mb-px ${tab === t ? "border-accent text-accent" : "border-transparent text-muted"}`}>
            {t}{t === "messages" && unread > 0 && <span className="ml-2 rounded-full bg-accent text-accent-ink px-2 py-0.5 text-xs">{unread}</span>}
          </button>
        ))}
      </div>
      {tab === "projects" && <Projects />}
      {tab === "experience" && <Experience />}
      <Messages hidden={tab !== "messages"} onUnread={setUnread} />
    </div>
  );
}

/* ---------------- Projects ---------------- */
const blankProject = { title: "", category: "3D Modeling", description: "", tools: "", image: "", video: "", tall: false, demo: false };

function Projects() {
  const { toast, confirm } = useFeedback();
  const [list, setList] = useState<Project[]>([]);
  const [form, setForm] = useState<(typeof blankProject & { id?: string }) | null>(null);
  const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  const load = useCallback(() => api<Project[]>("/api/admin/projects").then(setList).catch((e) => setErr(e.message)), []);
  useEffect(() => { load(); }, [load]);

  async function save() {
    if (!form) return;
    setBusy(true); setErr("");
    try {
      await api(form.id ? `/api/admin/projects/${form.id}` : "/api/admin/projects", form.id ? "PUT" : "POST", form);
      toast(form.id ? "Project updated" : "Project created");
      setForm(null); await load();
    } catch (e) { const m = e instanceof Error ? e.message : "Failed"; setErr(m); toast(m, "error"); }
    setBusy(false);
  }
  async function del(p: Project) {
    if (!(await confirm({ title: "Delete this project?", message: `"${p.title}" will be removed from your portfolio. This cannot be undone.`, confirmLabel: "Delete", danger: true }))) return;
    try { await api(`/api/admin/projects/${p.id}`, "DELETE"); toast("Project deleted"); await load(); } catch (e) { const m = e instanceof Error ? e.message : "Failed"; setErr(m); toast(m, "error"); }
  }

  if (form) return (
    <div className="space-y-5 rounded-3xl border border-line bg-card p-5 md:p-8">
      <h2 className="font-display text-xl font-bold">{form.id ? "Edit project" : "New project"}</h2>
      <Field label="Title"><input className={input} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></Field>
      <Field label="Category"><select className={input} value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>{categories.filter((c) => c !== "All Projects").map((c) => <option key={c}>{c}</option>)}</select></Field>
      <Field label="Description"><textarea rows={4} className={input} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></Field>
      <Field label="Tools (comma separated)"><input className={input} value={form.tools} onChange={(e) => setForm({ ...form, tools: e.target.value })} placeholder="Maya, ZBrush" /></Field>
      <MediaField label="Cover image (required)" kind="image" value={form.image} onChange={(v) => setForm({ ...form, image: v })} />
      <MediaField label="Video (optional)" kind="video" allowUrl value={form.video} onChange={(v) => setForm({ ...form, video: v })} />
      <div className="flex flex-wrap gap-6">
        <label className="flex items-center gap-2"><input type="checkbox" checked={form.tall} onChange={(e) => setForm({ ...form, tall: e.target.checked })} /> Tall card in grid</label>
        <label className="flex items-center gap-2"><input type="checkbox" checked={form.demo} onChange={(e) => setForm({ ...form, demo: e.target.checked })} /> Mark as &quot;Demo concept&quot;</label>
      </div>
      {err && <p role="alert" className="text-sm text-red-500">{err}</p>}
      <div className="flex gap-3"><button onClick={save} disabled={busy} className={primary}>{busy ? "Saving…" : "Save project"}</button><button onClick={() => { setForm(null); setErr(""); }} className={ghost}>Cancel</button></div>
    </div>
  );

  return (
    <div>
      <div className="mb-5 flex items-center justify-between"><p className="text-sm text-muted">{list.length} projects · newest first</p><button className={primary} onClick={() => setForm({ ...blankProject })}>+ New project</button></div>
      {err && <p role="alert" className="mb-3 text-sm text-red-500">{err}</p>}
      <ul className="space-y-3">
        {list.map((p) => (
          <li key={p.id} className="flex items-center gap-4 rounded-2xl border border-line bg-card p-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.image} alt="" className="size-16 rounded-xl object-cover shrink-0" />
            <div className="min-w-0 flex-1"><p className="truncate font-semibold">{p.title}</p><p className="text-xs text-muted">{p.category}{p.video ? " · video" : ""}{p.demo ? " · demo" : ""}</p></div>
            <button className={ghost} onClick={() => setForm({ ...p, tools: p.tools.join(", "), video: p.video ?? "", tall: !!p.tall })}>Edit</button>
            <button className={`${ghost} text-red-500`} onClick={() => del(p)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------------- Experience ---------------- */
const blankExp = { company: "", period: "", role: "", description: "", logo: "", order: 0 };

function Experience() {
  const { toast, confirm } = useFeedback();
  const [list, setList] = useState<ExperienceItem[]>([]);
  const [form, setForm] = useState<(typeof blankExp & { id?: string }) | null>(null);
  const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  const load = useCallback(() => api<ExperienceItem[]>("/api/admin/experience").then(setList).catch((e) => setErr(e.message)), []);
  useEffect(() => { load(); }, [load]);

  async function save() {
    if (!form) return;
    setBusy(true); setErr("");
    try {
      await api(form.id ? `/api/admin/experience/${form.id}` : "/api/admin/experience", form.id ? "PUT" : "POST", form);
      toast(form.id ? "Experience updated" : "Experience added");
      setForm(null); await load();
    } catch (e) { const m = e instanceof Error ? e.message : "Failed"; setErr(m); toast(m, "error"); }
    setBusy(false);
  }
  async function del(x: ExperienceItem) {
    if (!(await confirm({ title: "Delete this experience?", message: `"${x.company}" will be removed from the timeline.`, confirmLabel: "Delete", danger: true }))) return;
    try { await api(`/api/admin/experience/${x.id}`, "DELETE"); toast("Experience deleted"); await load(); } catch (e) { const m = e instanceof Error ? e.message : "Failed"; setErr(m); toast(m, "error"); }
  }

  if (form) return (
    <div className="space-y-5 rounded-3xl border border-line bg-card p-5 md:p-8">
      <h2 className="font-display text-xl font-bold">{form.id ? "Edit experience" : "New experience"}</h2>
      <Field label="Company"><input className={input} value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} /></Field>
      <Field label="Period (e.g. 2015 – 2023)"><input className={input} value={form.period} onChange={(e) => setForm({ ...form, period: e.target.value })} /></Field>
      <Field label="Role / Job title"><input className={input} value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} /></Field>
      <Field label="Description"><textarea rows={4} className={input} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></Field>
      <Field label="Order (1 = top of timeline)"><input type="number" className={input} value={form.order} onChange={(e) => setForm({ ...form, order: Number(e.target.value) })} /></Field>
      <MediaField label="Company logo (optional)" kind="image" value={form.logo} onChange={(v) => setForm({ ...form, logo: v })} />
      {err && <p role="alert" className="text-sm text-red-500">{err}</p>}
      <div className="flex gap-3"><button onClick={save} disabled={busy} className={primary}>{busy ? "Saving…" : "Save"}</button><button onClick={() => { setForm(null); setErr(""); }} className={ghost}>Cancel</button></div>
    </div>
  );

  return (
    <div>
      <div className="mb-5 flex items-center justify-between"><p className="text-sm text-muted">{list.length} entries</p><button className={primary} onClick={() => setForm({ ...blankExp, order: (list.at(-1)?.order ?? 0) + 1 })}>+ New entry</button></div>
      {err && <p role="alert" className="mb-3 text-sm text-red-500">{err}</p>}
      <ul className="space-y-3">
        {list.map((x) => (
          <li key={x.id} className="flex items-center gap-4 rounded-2xl border border-line bg-card p-4">
            <div className="min-w-0 flex-1"><p className="font-semibold">{x.company}</p><p className="text-xs text-muted">{x.period}{x.role ? ` · ${x.role}` : ""}</p></div>
            <button className={ghost} onClick={() => setForm({ ...x, logo: x.logo ?? "" })}>Edit</button>
            <button className={`${ghost} text-red-500`} onClick={() => del(x)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------------- Messages ---------------- */
function Messages({ hidden, onUnread }: { hidden: boolean; onUnread: (n: number) => void }) {
  const { toast, confirm } = useFeedback();
  const [list, setList] = useState<Msg[]>([]);
  const [open, setOpen] = useState<string | null>(null);
  const [err, setErr] = useState("");
  const load = useCallback(() => api<Msg[]>("/api/admin/messages").then((l) => { setList(l); onUnread(l.filter((m) => !m.read).length); }).catch((e) => setErr(e.message)), [onUnread]);
  useEffect(() => { load(); }, [load]);

  const setRead = async (m: Msg, read: boolean) => { try { await api(`/api/admin/messages/${m.id}`, "PATCH", { read }); if (!read) toast("Marked as unread", "info"); await load(); } catch (e) { const msg = e instanceof Error ? e.message : "Failed"; setErr(msg); toast(msg, "error"); } };
  const del = async (m: Msg) => {
    if (!(await confirm({ title: "Delete this message?", message: `Message from ${m.name} (${m.email}) will be permanently deleted.`, confirmLabel: "Delete", danger: true }))) return;
    try { await api(`/api/admin/messages/${m.id}`, "DELETE"); toast("Message deleted"); setOpen(null); await load(); } catch (e) { const msg = e instanceof Error ? e.message : "Failed"; setErr(msg); toast(msg, "error"); }
  };

  return (
    <div hidden={hidden}>
      <div className="mb-5 flex items-center justify-between"><p className="text-sm text-muted">{list.length} messages</p><button className={ghost} onClick={load}>Refresh</button></div>
      {err && <p role="alert" className="mb-3 text-sm text-red-500">{err}</p>}
      {!list.length && <p className="text-muted">No messages yet. Submissions from the contact form appear here.</p>}
      <ul className="space-y-3">
        {list.map((m) => (
          <li key={m.id} className={`rounded-2xl border bg-card p-4 ${m.read ? "border-line" : "border-accent/60"}`}>
            <button className="flex w-full items-start justify-between gap-3 text-left" onClick={() => { setOpen(open === m.id ? null : m.id); if (!m.read) setRead(m, true); }}>
              <span className="min-w-0"><span className="block truncate font-semibold">{!m.read && <span className="mr-2 inline-block size-2 rounded-full bg-accent" />}{m.subject}</span><span className="block truncate text-sm text-muted">{m.name} · {m.email}</span></span>
              <time className="shrink-0 text-xs text-muted">{new Date(m.createdAt).toLocaleString()}</time>
            </button>
            {open === m.id && (
              <div className="mt-4 border-t border-line pt-4">
                <p className="whitespace-pre-wrap break-words">{m.message}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <a className={`${primary} inline-flex items-center`} href={`mailto:${m.email}?subject=${encodeURIComponent("Re: " + m.subject)}`}>Reply by email</a>
                  <button className={ghost} onClick={() => setRead(m, false)}>Mark unread</button>
                  <button className={`${ghost} text-red-500`} onClick={() => del(m)}>Delete</button>
                </div>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
