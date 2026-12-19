import { ArrowUp, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { navItems, siteConfig } from "@/config/portfolio";
import { socialLinks } from "@/config/social";
import { Logo } from "../ui/Logo";
import { SocialIcon } from "../ui/SocialIcons";

function socialUrl(s: (typeof socialLinks)[number]) {
  return s.url || (s.key === "whatsapp" && siteConfig.contact.whatsappNumber ? `https://wa.me/${siteConfig.contact.whatsappNumber}` : "");
}

const heading = "text-[11px] tracking-[0.3em] uppercase text-accent font-semibold mb-5";
const link = "group inline-flex items-center gap-2 text-sm text-muted hover:text-fg transition-colors";

export function Footer() {
  const { email, phone, whatsappNumber } = siteConfig.contact;
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-line">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_0%,color-mix(in_srgb,var(--accent)_10%,transparent),transparent_70%)]" aria-hidden />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        {/* CTA band */}
        <div className="-mt-px grid gap-8 border-b border-line py-14 md:py-20 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="eyebrow mb-4">Have an idea?</p>
            <h2 className="font-display font-bold leading-[0.95] tracking-[-0.03em] text-[clamp(2rem,5.5vw,4.25rem)]">
              Let&apos;s build something <span className="text-accent">extraordinary</span> together.
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href="#contact" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-accent px-7 text-sm font-semibold tracking-widest text-accent-ink transition hover:scale-[1.03]">
              START A PROJECT <ArrowUpRight size={18} aria-hidden />
            </a>
            {whatsappNumber && (
              <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noopener noreferrer" className="glass inline-flex min-h-12 items-center gap-2 rounded-full px-7 text-sm font-semibold tracking-widest transition hover:border-accent hover:text-accent">
                <SocialIcon name="whatsapp" size={18} /> WHATSAPP
              </a>
            )}
          </div>
        </div>

        {/* Columns */}
        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1.3fr_1.2fr]">
          <div>
            <a href="#home" aria-label="Back to top" className="inline-block"><Logo size={84} tagline hideTextOnMobile={false} /></a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">{siteConfig.tagline}</p>
            <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-[11px] tracking-[0.2em] text-muted">
              <span className="size-1.5 rounded-full bg-accent animate-pulse" aria-hidden /> {siteConfig.careerStartYear} – PRESENT
            </p>
          </div>

          <nav aria-label="Footer">
            <h3 className={heading}>Explore</h3>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-1">
              {navItems.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} className={link}>
                    <span className="h-px w-0 bg-accent transition-all duration-300 group-hover:w-3" aria-hidden />
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className={heading}>Get in touch</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3 text-muted"><MapPin size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden /><span>{siteConfig.location}</span></li>
              {phone && <li><a href={`tel:${phone.replace(/\s/g, "")}`} className={`${link} gap-3`}><Phone size={18} className="text-accent" aria-hidden />{phone}</a></li>}
              {email && <li><a href={`mailto:${email}`} className={`${link} gap-3 break-all`}><Mail size={18} className="shrink-0 text-accent" aria-hidden />{email}</a></li>}
            </ul>
          </div>

          <div>
            <h3 className={heading}>Follow</h3>
            <ul className="space-y-3">
              {socialLinks.map((s) => {
                const url = socialUrl(s);
                const inner = (<><span className="grid size-9 place-items-center rounded-full border border-line transition group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink"><SocialIcon name={s.key} size={16} /></span>{s.label}</>);
                return (
                  <li key={s.label}>
                    {url
                      ? <a href={url} target="_blank" rel="noopener noreferrer" className={link}>{inner}</a>
                      : <span className={`${link} cursor-not-allowed opacity-40`} title="Link not set yet">{inner}</span>}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>

      {/* Wordmark */}
      <div className="pointer-events-none relative select-none overflow-hidden" aria-hidden>
        <p className="text-outline whitespace-nowrap text-center font-display font-bold leading-[0.8] tracking-[-0.05em] opacity-[0.14] text-[clamp(2.5rem,11.2vw,12rem)]">
          NIRANJAN KUMAR
        </p>
      </div>

      {/* Bottom bar */}
      <div className="relative border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-6 text-xs text-muted md:flex-row md:items-center md:justify-between md:px-8">
          <p className="max-w-3xl leading-relaxed">
            © {year} {siteConfig.name}. All rights reserved. Designed &amp; developed by{" "}
            {siteConfig.credit.url
              ? <a href={siteConfig.credit.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-accent hover:underline">{siteConfig.credit.name}</a>
              : <span className="font-semibold text-accent">{siteConfig.credit.name}</span>}
            . Portfolio tiles are demo placeholders until replaced with original work.
          </p>
          <a href="#home" className="inline-flex min-h-11 shrink-0 items-center gap-2 self-start rounded-full border border-line px-5 font-semibold tracking-widest transition hover:border-accent hover:text-accent md:self-auto">
            BACK TO TOP <ArrowUp size={14} aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}
