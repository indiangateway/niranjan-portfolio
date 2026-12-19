"use client";
import { Loader2, Mail, MapPin, MessageCircle, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { siteConfig } from "@/config/portfolio";
import { validateContact, type ContactErrors, type ContactValues } from "@/lib/validation";
import { Reveal } from "../ui/Reveal";
import { SocialLinks } from "../ui/SocialLinks";

const empty: ContactValues = { name: "", email: "", subject: "", message: "" };
type Status = { kind: "idle" } | { kind: "sending" } | { kind: "ok" } | { kind: "error"; msg: string };

export function Contact() {
  const [v, setV] = useState(empty);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const { email, whatsappNumber, phone, formEndpoint } = siteConfig.contact;

  const set = (k: keyof ContactValues) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setV((s) => ({ ...s, [k]: e.target.value }));
    if (errors[k]) setErrors((s) => ({ ...s, [k]: undefined }));
  };

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const errs = validateContact(v);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setStatus({ kind: "sending" });
    try {
      const hp = (e.currentTarget.elements.namedItem("website") as HTMLInputElement | null)?.value ?? "";
      const r = await fetch(formEndpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...v, website: hp }) });
      if (!r.ok) {
        const j = await r.json().catch(() => ({}));
        throw new Error(j.error || "Something went wrong.");
      }
      setStatus({ kind: "ok" });
      setV(empty);
    } catch (err) {
      setStatus({ kind: "error", msg: err instanceof Error ? err.message : "Network error. Please try again." });
    }
  }

  const field = "w-full rounded-xl border bg-card px-4 py-3.5 outline-none transition focus:border-accent min-h-12";
  const Err = ({ id, m }: { id: string; m?: string }) => (m ? <p id={id} role="alert" className="mt-1.5 text-sm text-red-500">{m}</p> : null);
  const btn = "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold tracking-widest transition min-h-12";

  return (
    <section id="contact" className="py-16 md:py-24 relative overflow-hidden">
      <div className="absolute inset-0 -z-0 bg-[radial-gradient(50%_50%_at_20%_80%,color-mix(in_srgb,var(--accent)_12%,transparent),transparent_70%)]" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8 grid lg:grid-cols-2 gap-12 lg:gap-20">
        <div>
          <Reveal><p className="eyebrow mb-4">08 — Contact</p></Reveal>
          <Reveal><h2 className="section-title">LET&apos;S CREATE SOMETHING AMAZING</h2></Reveal>
          <Reveal delay={0.1}><p className="mt-6 text-muted text-lg max-w-md">Have a creative project or an exciting idea? Let&apos;s collaborate and bring your vision to life.</p></Reveal>
          <Reveal delay={0.2}>
            <ul className="mt-10 space-y-4">
              <li className="flex items-start gap-3"><MapPin className="text-accent mt-0.5" size={20} aria-hidden /><div><p className="font-semibold">{siteConfig.name}</p><p className="text-muted text-sm">{siteConfig.location}.</p></div></li>
              {email && <li className="flex items-center gap-3"><Mail className="text-accent" size={20} aria-hidden /><a className="hover:text-accent" href={`mailto:${email}`}>{email}</a></li>}
              {phone && <li className="flex items-center gap-3"><MessageCircle className="text-accent" size={20} aria-hidden /><a className="hover:text-accent" href={`tel:${phone.replace(/\s/g, "")}`}>{phone}</a></li>}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              {whatsappNumber
                ? <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noopener noreferrer" className={`${btn} bg-accent text-accent-ink hover:scale-[1.03]`}><MessageCircle size={18} aria-hidden /> WHATSAPP</a>
                : <span className={`${btn} border border-dashed border-line text-muted cursor-not-allowed`} title="Set contact.whatsappNumber in src/config/portfolio.ts"><MessageCircle size={18} aria-hidden /> WHATSAPP (NOT SET)</span>}
              {email
                ? <a href={`mailto:${email}`} className={`${btn} glass hover:border-accent hover:text-accent`}><Mail size={18} aria-hidden /> EMAIL ME</a>
                : <span className={`${btn} border border-dashed border-line text-muted cursor-not-allowed`} title="Set contact.email in src/config/portfolio.ts"><Mail size={18} aria-hidden /> EMAIL (NOT SET)</span>}
            </div>
            <SocialLinks className="mt-8" />
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <form onSubmit={submit} noValidate className="rounded-3xl border border-line bg-card/70 backdrop-blur p-6 md:p-8 space-y-5" aria-label="Contact form">
            {(["name", "email", "subject"] as const).map((k) => (
              <div key={k}>
                <label htmlFor={`f-${k}`} className="mb-2 block text-xs tracking-[0.2em] uppercase text-muted">{k}</label>
                <input id={`f-${k}`} name={k} type={k === "email" ? "email" : "text"} autoComplete={k === "email" ? "email" : k === "name" ? "name" : "off"} value={v[k]} onChange={set(k)}
                  aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `e-${k}` : undefined} className={`${field} ${errors[k] ? "border-red-500" : "border-line"}`} />
                <Err id={`e-${k}`} m={errors[k]} />
              </div>
            ))}
            <div>
              <label htmlFor="f-message" className="mb-2 block text-xs tracking-[0.2em] uppercase text-muted">Message</label>
              <textarea id="f-message" name="message" rows={5} value={v.message} onChange={set("message")} aria-invalid={!!errors.message} aria-describedby={errors.message ? "e-message" : undefined}
                className={`${field} resize-y ${errors.message ? "border-red-500" : "border-line"}`} />
              <Err id="e-message" m={errors.message} />
            </div>
            {/* honeypot */}
            <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
            <button type="submit" disabled={status.kind === "sending"} className={`${btn} w-full bg-accent text-accent-ink hover:scale-[1.01] disabled:opacity-60`}>
              {status.kind === "sending" ? <><Loader2 className="animate-spin" size={18} /> SENDING…</> : <><Send size={18} aria-hidden /> SEND MESSAGE</>}
            </button>
            <div aria-live="polite">
              {status.kind === "ok" && <p className="text-accent text-sm">Thank you — your message was delivered.</p>}
              {status.kind === "error" && <p role="alert" className="text-red-500 text-sm">{status.msg}</p>}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
