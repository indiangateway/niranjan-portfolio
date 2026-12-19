"use client";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navItems, siteConfig } from "@/config/portfolio";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useLockBody } from "@/hooks/useLockBody";
import { useTheme } from "@/hooks/useTheme";
import { Logo } from "../ui/Logo";
import { ResumeButton } from "../Hero/Hero";

const ids = navItems.map((n) => n.id);

export function Header() {
  const active = useActiveSection(ids);
  const { theme, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useLockBody(open);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", k);
    return () => document.removeEventListener("keydown", k);
  }, [open]);

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${scrolled || open ? "glass border-x-0 border-t-0 py-3" : "py-5"}`}>
      <nav aria-label="Primary" className="mx-auto max-w-7xl px-5 md:px-8 flex items-center justify-between gap-4">
        <a href="#home" className="shrink-0" aria-label={`${siteConfig.name} — home`}>
          <Logo size={46} />
        </a>

        <ul className="hidden lg:flex items-center gap-7">
          {navItems.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} aria-current={active === n.id ? "true" : undefined}
                className={`relative text-xs tracking-[0.18em] uppercase font-medium py-2 transition ${active === n.id ? "text-accent" : "text-muted hover:text-fg"}`}>
                {n.label}
                {active === n.id && <motion.span layoutId="nav-dot" className="absolute -bottom-0.5 left-0 right-0 h-px bg-accent" />}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ResumeButton variant="ghost" label="RESUME" className="hidden md:inline-flex" />
          <button onClick={toggle} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`} className="grid place-items-center size-11 rounded-full glass hover:text-accent transition">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={theme} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
              </motion.span>
            </AnimatePresence>
          </button>
          <button onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? "Close menu" : "Open menu"} className="lg:hidden grid place-items-center size-11 rounded-full glass">
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div id="mobile-nav" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="lg:hidden overflow-hidden">
            <ul className="px-5 py-6 flex flex-col gap-1 max-h-[80svh] overflow-y-auto">
              {navItems.map((n, i) => (
                <motion.li key={n.id} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}>
                  <a href={`#${n.id}`} onClick={() => setOpen(false)} className={`block py-3 font-display text-2xl font-semibold border-b border-line ${active === n.id ? "text-accent" : ""}`}>
                    {n.label}
                  </a>
                </motion.li>
              ))}
              <li className="pt-4"><ResumeButton variant="outline" label="DOWNLOAD RESUME" /></li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
