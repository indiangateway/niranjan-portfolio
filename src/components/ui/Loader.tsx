"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { useLockBody } from "@/hooks/useLockBody";

export function Loader() {
  const [show, setShow] = useState(true);
  const [pct, setPct] = useState(0);
  useLockBody(show);
  useEffect(() => {
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 1100);
      setPct(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(tick); else setTimeout(() => setShow(false), 150);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.div className="fixed inset-0 z-[200] grid place-items-center bg-bg" exit={{ y: "-100%" }} transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }} role="status" aria-label="Loading">
          <div className="text-center">
            <motion.div initial={{ scale: 0.6, opacity: 0, rotate: -20 }} animate={{ scale: 1, opacity: 1, rotate: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} className="flex justify-center"><Logo size={96} stacked /></motion.div>
            <div className="mt-6 h-px w-48 bg-line overflow-hidden"><div className="h-full bg-accent" style={{ width: `${pct}%` }} /></div>
            <div className="mt-3 text-xs tracking-[0.3em] text-muted tabular-nums">{pct}%</div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
