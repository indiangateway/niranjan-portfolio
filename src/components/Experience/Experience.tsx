"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Building2 } from "lucide-react";
import { useEffect, useRef } from "react";
import type { ExperienceItem } from "@/data/experience";
import { siteConfig } from "@/config/portfolio";
import { Reveal, SectionHeader } from "../ui/Reveal";

export function Experience({ experience }: { experience: ExperienceItem[] }) {
  const root = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      if (reduce) { gsap.set(line.current, { scaleY: 1 }); return; }
      gsap.fromTo(line.current, { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top 70%", end: "bottom 70%", scrub: 0.6 } });
      gsap.utils.toArray<HTMLElement>(".tl-dot").forEach((d) =>
        gsap.fromTo(d, { scale: 0.4, backgroundColor: "var(--card)" }, { scale: 1, backgroundColor: "var(--accent)", scrollTrigger: { trigger: d, start: "top 72%", toggleActions: "play none none reverse" } }));
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" className="py-16 md:py-24 bg-[color-mix(in_srgb,var(--card)_40%,var(--bg))]">
      <div className="mx-auto max-w-5xl px-5 md:px-8">
        <SectionHeader eyebrow="04 — Journey" title="PROFESSIONAL EXPERIENCE" />
        <Reveal>
          <p className="-mt-4 mb-10 inline-flex glass rounded-full px-5 py-2 text-sm">Overall experience: <strong className="ml-2 text-accent">{siteConfig.careerStartYear} – Present</strong></p>
        </Reveal>
        <div ref={root} className="relative">
          <div className="absolute left-[19px] md:left-1/2 top-0 bottom-0 w-px bg-line md:-translate-x-1/2" aria-hidden />
          <div ref={line} className="absolute left-[19px] md:left-1/2 top-0 bottom-0 w-px bg-accent origin-top md:-translate-x-1/2 shadow-[0_0_12px_var(--accent)]" aria-hidden />
          <ol className="space-y-12 md:space-y-20">
            {experience.map((x, i) => {
              const right = i % 2 === 1;
              return (
                <li key={x.id} className="relative grid md:grid-cols-2 gap-6 pl-14 md:pl-0">
                  <span className="tl-dot absolute left-[11px] md:left-1/2 top-6 size-4 rounded-full border-2 border-accent md:-translate-x-1/2" aria-hidden />
                  <Reveal className={right ? "md:col-start-2 md:pl-14" : "md:pr-14"} y={40}>
                    <article className="rounded-2xl border border-line bg-card p-6 hover:border-accent/60 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="grid place-items-center size-12 shrink-0 overflow-hidden rounded-xl border border-dashed border-line text-muted" title="Company logo">{x.logo ? <img src={x.logo} alt={`${x.company} logo`} className="size-full object-contain" loading="lazy" /> : <Building2 size={22} aria-hidden />}</div>
                        <div>
                          <p className="text-xs tracking-[0.25em] text-accent font-semibold">{x.period}</p>
                          <h3 className="font-display text-xl md:text-2xl font-bold uppercase">{x.company}</h3>
                        </div>
                      </div>
                      <p className="mt-4 text-sm text-muted italic">{x.role || "Role — to be added"}</p>
                      <p className="mt-1 text-sm text-muted">{x.description}</p>
                    </article>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
