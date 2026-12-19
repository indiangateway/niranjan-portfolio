"use client";
import { motion } from "framer-motion";
import { Atom, Cpu, GraduationCap } from "lucide-react";
import { education } from "@/data/education";
import { SectionHeader } from "../ui/Reveal";

const icons = { cpu: Cpu, atom: Atom };

export function Education() {
  return (
    <section id="education" className="py-16 md:py-24">
      <div className="mx-auto max-w-5xl px-5 md:px-8">
        <SectionHeader eyebrow="05 — Foundation" title="EDUCATION" />
        <ul className="grid gap-5 md:grid-cols-2">
          {education.map((e, i) => {
            const Icon = icons[e.icon];
            return (
              <motion.li key={e.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12, duration: 0.7 }} whileHover={{ y: -6 }}
                className="relative overflow-hidden rounded-3xl border border-line bg-card p-8 hover:border-accent/60 transition-colors">
                <GraduationCap className="absolute -right-4 -bottom-4 size-32 text-accent/10" aria-hidden />
                <div className="grid place-items-center size-14 rounded-2xl bg-accent/10 text-accent"><Icon size={28} aria-hidden /></div>
                <h3 className="mt-6 font-display text-2xl font-bold leading-tight">{e.title}</h3>
                <p className="mt-2 text-sm text-muted">{e.detail}</p>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
