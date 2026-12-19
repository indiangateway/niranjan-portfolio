"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { processSteps } from "@/data/process";
import { SectionHeader } from "../ui/Reveal";

export function Process() {
  const root = useRef<HTMLOListElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".step").forEach((el, i) => {
        const bar = el.querySelector(".conn");
        const t = { trigger: el, start: "top 82%", toggleActions: "play none none reverse" };
        if (reduce) { gsap.set([el, bar], { clearProps: "all" }); return; }
        gsap.from(el, { opacity: 0, y: 40, duration: 0.7, delay: (i % 4) * 0.05, scrollTrigger: t });
        if (bar) gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: "power2.out", scrollTrigger: t });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="process" className="py-16 md:py-24 bg-[color-mix(in_srgb,var(--card)_40%,var(--bg))]">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeader eyebrow="07 — Workflow" title="THE CREATIVE PROCESS" sub="Seven connected stages from idea to final frame." />
        <ol ref={root} className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((s) => (
            <li key={s.n} className="step relative">
              <div className="flex items-center gap-3">
                <span className="grid place-items-center size-12 shrink-0 rounded-full border border-accent text-accent font-display font-bold">{s.n}</span>
                <span className="conn h-px flex-1 origin-left bg-gradient-to-r from-accent to-transparent" aria-hidden />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
