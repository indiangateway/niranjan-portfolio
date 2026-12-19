"use client";
import { motion } from "framer-motion";
import { Box, Hammer, Layers, Mountain, Palette, Pencil, Play, Sparkles, Sun, User, Film, Bone } from "lucide-react";
import { expertise, type Expertise as E } from "@/data/expertise";
import { SectionHeader } from "../ui/Reveal";
import { Tilt } from "../ui/Tilt";

const icons: Record<E["icon"], typeof Box> = { box: Box, user: User, film: Film, hammer: Hammer, sun: Sun, pencil: Pencil, bone: Bone, sparkles: Sparkles, play: Play, mountain: Mountain, palette: Palette, layers: Layers };

export function Expertise() {
  return (
    <section id="expertise" className="py-16 md:py-24 bg-[color-mix(in_srgb,var(--card)_40%,var(--bg))]">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeader eyebrow="02 — Services" title="EXPERTISE ACROSS THE PIPELINE" sub="From the first concept sketch to the final composite — twelve disciplines, one connected workflow." />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {expertise.map((x, i) => {
            const Icon = icons[x.icon];
            return (
              <motion.li key={x.title} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.6, delay: (i % 4) * 0.08 }}>
                <Tilt className="h-full">
                  <article className="group relative h-full overflow-hidden rounded-2xl border border-line bg-card p-6 transition-colors hover:border-accent/60">
                    <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-[radial-gradient(240px_circle_at_var(--mx,50%)_var(--my,50%),color-mix(in_srgb,var(--accent)_22%,transparent),transparent_70%)]" />
                    <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
                    <div className="relative my-5 grid place-items-center size-14 rounded-xl bg-accent/10 text-accent group-hover:bg-accent group-hover:text-accent-ink group-hover:rotate-6 transition">
                      <Icon size={26} aria-hidden />
                    </div>
                    <h3 className="relative font-display text-xl font-semibold">{x.title}</h3>
                    <p className="relative mt-2 text-sm text-muted leading-relaxed">{x.description}</p>
                  </article>
                </Tilt>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
