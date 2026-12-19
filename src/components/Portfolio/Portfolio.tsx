"use client";
import { AnimatePresence, motion } from "framer-motion";
import { Play } from "lucide-react";
import Image from "next/image";
import { useCallback, useMemo, useState } from "react";
import { categories, type Category, type Project } from "@/data/projects";
import { SectionHeader } from "../ui/Reveal";
import { ProjectModal } from "./ProjectModal";

export function Portfolio({ projects }: { projects: Project[] }) {
  const [cat, setCat] = useState<(typeof categories)[number]>("All Projects");
  const [openId, setOpenId] = useState<string | null>(null);
  const list = useMemo(() => (cat === "All Projects" ? projects : projects.filter((p) => p.category === (cat as Category))), [cat, projects]);
  const index = list.findIndex((p) => p.id === openId);
  const close = useCallback(() => setOpenId(null), []);

  return (
    <section id="portfolio" className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeader eyebrow="06 — Selected Work" title="MY WORK" sub="A layout preview using demo placeholders. Every item below is a concept tile, not a verified client project — swap in real artwork in src/data/projects.ts." />

        <div role="tablist" aria-label="Filter projects by category" className="mb-10 flex gap-2 overflow-x-auto pb-2 -mx-5 px-5 md:mx-0 md:px-0 md:flex-wrap [scrollbar-width:none]">
          {categories.map((c) => (
            <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)}
              className={`shrink-0 rounded-full px-4 py-2.5 text-xs tracking-widest font-semibold border transition min-h-11 ${cat === c ? "bg-accent text-accent-ink border-accent" : "border-line text-muted hover:text-fg hover:border-accent/60"}`}>
              {c.toUpperCase()}
            </button>
          ))}
        </div>

        <motion.ul layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 auto-rows-[260px] sm:auto-rows-[240px] grid-flow-dense gap-4">
          <AnimatePresence mode="popLayout">
            {list.map((p) => (
              <motion.li key={p.id} layout initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.92 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className={p.tall ? "sm:row-span-2 row-span-1" : ""}>
                <button onClick={() => setOpenId(p.id)} aria-label={`Open project: ${p.title}`} data-cursor
                  className="group relative block size-full overflow-hidden rounded-2xl border border-line bg-card text-left">
                  <Image src={p.image} alt={`${p.title} — demo placeholder artwork`} fill sizes="(max-width:640px) 100vw,(max-width:1024px) 50vw,33vw" loading="lazy"
                    className="object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent opacity-80 group-hover:opacity-100 transition" />
                  {p.video && <span className="absolute top-4 right-4 grid size-10 place-items-center rounded-full glass"><Play size={16} aria-hidden /></span>}
                  {p.demo && <span className="absolute top-4 left-4 rounded-full bg-black/60 text-white backdrop-blur px-3 py-1 text-[10px] tracking-[0.2em] font-semibold">DEMO CONCEPT</span>}
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white translate-y-2 group-hover:translate-y-0 transition">
                    <p className="text-[10px] tracking-[0.25em] text-[#B8FF4A]">{p.category.toUpperCase()}</p>
                    <h3 className="mt-1 font-display text-lg md:text-xl font-semibold">{p.title}</h3>
                  </div>
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>

      <ProjectModal list={list} index={index} onClose={close} onNav={(i) => setOpenId(list[i].id)} />
    </section>
  );
}
