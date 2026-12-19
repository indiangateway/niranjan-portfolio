"use client";
import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, Download } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/config/portfolio";
import { useDeviceCaps } from "@/hooks/useDeviceCaps";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

export function Hero() {
  const { reducedMotion, lowPower, ready } = useDeviceCaps();
  const reduce = useReducedMotion();
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  // Pause rendering when the hero is off-screen.
  useEffect(() => {
    if (!wrap.current) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.05 });
    io.observe(wrap.current);
    return () => io.disconnect();
  }, []);

  const first = siteConfig.name.split(" ")[0].toUpperCase();
  const last = siteConfig.name.split(" ")[1].toUpperCase();
  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <section id="home" ref={wrap} className="relative min-h-svh flex items-center overflow-hidden grain">
      <div className="absolute inset-0 -z-0 bg-[radial-gradient(60%_50%_at_70%_40%,color-mix(in_srgb,var(--accent)_16%,transparent),transparent_70%)]" />
      {/* 3D layer */}
      <div className="absolute inset-0 md:left-[28%] opacity-30 sm:opacity-50 md:opacity-100 [mask-image:linear-gradient(to_bottom,black_75%,transparent)]">
        {ready && !reducedMotion ? (
          <HeroScene low={lowPower} active={visible} />
        ) : (
          <div className="absolute right-[10%] top-1/2 -translate-y-1/2 size-64 md:size-96 rounded-full bg-[radial-gradient(circle_at_30%_30%,#fff,var(--accent)_30%,#0b0c10_75%)] opacity-70 blur-[1px]" aria-hidden />
        )}
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 md:px-8 pt-28 pb-24 pointer-events-none">
        <motion.div initial={reduce ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1.5, ease }}
          className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-8 text-xs tracking-[0.25em] font-semibold">
          <span className="size-2 rounded-full bg-accent animate-pulse" /> 20+ YEARS EXPERIENCE
        </motion.div>

        <h1 className="font-display font-bold leading-[0.88] tracking-[-0.04em] text-[clamp(2.9rem,12.5vw,10rem)]">
          <span className="block overflow-hidden pb-[0.06em]">
            <motion.span className="block" initial={reduce ? false : { y: "105%" }} animate={{ y: 0 }} transition={{ duration: 1.1, delay: 1.3, ease }}>{first}</motion.span>
          </span>
          <span className="block overflow-hidden pb-[0.06em]">
            <motion.span className="block text-outline" initial={reduce ? false : { y: "105%" }} animate={{ y: 0 }} transition={{ duration: 1.1, delay: 1.42, ease }}>{last}</motion.span>
          </span>
        </h1>

        <motion.p initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.9, duration: 0.8 }}
          className="mt-8 text-accent font-semibold tracking-[0.18em] text-xs sm:text-sm md:text-base">
          {siteConfig.heroSubtitle}
        </motion.p>
        <motion.p initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.05, duration: 0.8 }}
          className="mt-5 max-w-xl text-muted text-base md:text-lg leading-relaxed">
          {siteConfig.heroDescription}
        </motion.p>

        <motion.div initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.2, duration: 0.8 }}
          className="mt-10 flex flex-wrap gap-4 pointer-events-auto">
          <a href="#portfolio" className="group inline-flex items-center gap-2 rounded-full bg-accent text-accent-ink px-7 py-4 font-semibold text-sm tracking-widest hover:scale-[1.03] transition">
            EXPLORE MY WORK <ArrowDown size={16} className="group-hover:translate-y-1 transition" />
          </a>
          <ResumeButton variant="outline" label="DOWNLOAD RESUME" />
        </motion.div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-[10px] tracking-[0.35em] text-muted" aria-hidden>
        SCROLL
        <span className="relative block w-5 h-9 rounded-full border border-current">
          <span className="absolute left-1/2 top-2 -translate-x-1/2 size-1 rounded-full bg-accent animate-scroll-dot" />
        </span>
      </div>
    </section>
  );
}

export function ResumeButton({ variant = "outline", label = "RESUME", className = "" }: { variant?: "outline" | "ghost"; label?: string; className?: string }) {
  const url = siteConfig.resumeUrl;
  const base = variant === "outline"
    ? "glass rounded-full px-7 py-4 text-sm tracking-widest font-semibold hover:border-accent hover:text-accent"
    : "rounded-full px-4 py-2 text-xs tracking-widest font-semibold border border-line hover:border-accent hover:text-accent";
  const cls = `inline-flex items-center gap-2 transition ${base} ${className}`;
  if (!url) return (
    <button type="button" disabled title="Add resume PDF path in src/config/portfolio.ts" className={`${cls} opacity-60 cursor-not-allowed`}>
      <Download size={16} /> {label} <span className="text-[10px] opacity-70">(SOON)</span>
    </button>
  );
  return <a href={url} download className={cls}><Download size={16} /> {label}</a>;
}
