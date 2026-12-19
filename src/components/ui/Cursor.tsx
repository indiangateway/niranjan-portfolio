"use client";
import gsap from "gsap";
import { useEffect, useRef } from "react";
import { useDeviceCaps } from "@/hooks/useDeviceCaps";

/** Custom cursor (desktop fine-pointer only). */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const { finePointer, reducedMotion, ready } = useDeviceCaps();
  const on = ready && finePointer && !reducedMotion;

  useEffect(() => {
    if (!on) return;
    document.documentElement.classList.add("has-cursor");
    const dx = gsap.quickTo(dot.current, "x", { duration: 0.08 }), dy = gsap.quickTo(dot.current, "y", { duration: 0.08 });
    const rx = gsap.quickTo(ring.current, "x", { duration: 0.35, ease: "power3" }), ry = gsap.quickTo(ring.current, "y", { duration: 0.35, ease: "power3" });
    const move = (e: PointerEvent) => { gsap.set([dot.current, ring.current], { opacity: 1 }); dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY); };
    const over = (e: PointerEvent) => {
      const hot = (e.target as HTMLElement).closest("a,button,[data-cursor]");
      gsap.to(ring.current, { scale: hot ? 1.8 : 1, duration: 0.25 });
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerover", over);
    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
    };
  }, [on]);

  if (!on) return null;
  return (
    <>
      <div ref={ring} aria-hidden style={{ opacity: 0 }} className="pointer-events-none fixed top-0 left-0 z-[300] -ml-5 -mt-5 size-10 rounded-full border border-accent/70 mix-blend-difference" />
      <div ref={dot} aria-hidden style={{ opacity: 0 }} className="pointer-events-none fixed top-0 left-0 z-[300] -ml-1 -mt-1 size-2 rounded-full bg-accent" />
    </>
  );
}
