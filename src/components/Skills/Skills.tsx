"use client";
import { motion } from "framer-motion";
import { skillGroups } from "@/data/skills";
import { SectionHeader } from "../ui/Reveal";

const all = skillGroups.flatMap((g) => g.items);
const total = all.length;

export function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden py-16 md:py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(45%_40%_at_85%_20%,color-mix(in_srgb,var(--accent)_9%,transparent),transparent_70%),radial-gradient(40%_40%_at_10%_90%,color-mix(in_srgb,var(--accent)_7%,transparent),transparent_70%)]" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeader eyebrow="03 — Toolkit" title="SOFTWARE & TECHNICAL SKILLS" sub="The tools behind the work — grouped by pipeline stage, from first sculpt to final composite." />
          <p className="mb-8 md:mb-12 font-display leading-none" aria-label={`${total} creative tools`}>
            <span className="text-7xl md:text-8xl font-bold text-accent">{total}</span>
            <span className="ml-3 text-xs tracking-[0.3em] text-muted">CREATIVE TOOLS</span>
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {skillGroups.map((g, gi) => (
            <motion.article
              key={g.title}
              initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: gi * 0.12 }}
              className="relative rounded-3xl border border-line bg-card/80 p-3 min-[400px]:p-5 sm:p-7 backdrop-blur"
            >
              <span className="pointer-events-none absolute inset-x-8 -top-px h-px bg-gradient-to-r from-transparent via-accent to-transparent" aria-hidden />
              <header className="mb-6 flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl font-bold">{g.title}</h3>
                  <p className="mt-1 text-xs tracking-[0.2em] text-muted">{g.caption.toUpperCase()}</p>
                </div>
                <span className="rounded-full border border-line px-3 py-1 text-xs font-semibold tabular-nums text-accent">{String(g.items.length).padStart(2, "0")}</span>
              </header>

              <ul className="space-y-3">
                {g.items.map((s, i) => (
                  <motion.li
                    key={s.name}
                    initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.15 + i * 0.07 }}
                  >
                    <div
                      style={{ "--c": s.color } as React.CSSProperties}
                      className="group relative flex items-center gap-3 sm:gap-4 overflow-hidden rounded-2xl border border-line bg-bg/40 p-2.5 sm:p-3 sm:pr-5 transition duration-300 hover:-translate-y-1 hover:border-[var(--c)] hover:shadow-[0_14px_40px_-16px_var(--c)]"
                    >
                      <span className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[linear-gradient(100deg,color-mix(in_srgb,var(--c)_16%,transparent),transparent_60%)]" aria-hidden />
                      <span aria-hidden className="relative grid size-14 shrink-0 place-items-center rounded-xl text-lg font-bold text-white shadow-lg transition duration-300 group-hover:scale-110 group-hover:-rotate-3"
                        style={{ background: `linear-gradient(145deg, ${s.color}, color-mix(in srgb, ${s.color} 55%, #000))`, boxShadow: `0 10px 26px -10px ${s.color}` }}>
                        {s.mark}
                        <span className="absolute inset-0 rounded-xl ring-1 ring-inset ring-white/25" />
                      </span>
                      <div className="relative min-w-0 flex-1">
                        <p className="font-semibold leading-tight">{s.name}</p>
                        <p className="mt-1 text-sm text-muted">{s.use}</p>
                      </div>
                      <span aria-hidden className="relative hidden sm:block size-2 shrink-0 rounded-full bg-[var(--c)] opacity-60 transition group-hover:scale-150 group-hover:opacity-100" />
                    </div>
                  </motion.li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Tool ticker */}
      <div className="relative mt-12 overflow-hidden border-y border-line py-5 [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]" aria-hidden>
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
          {[...all, ...all].map((s, i) => (
            <span key={i} className="flex items-center gap-3 font-display text-xl font-semibold text-muted">
              <span className="size-2 rounded-full" style={{ background: s.color }} /> {s.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
