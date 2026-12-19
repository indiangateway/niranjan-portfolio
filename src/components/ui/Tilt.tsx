"use client";
import { useRef, type ReactNode } from "react";
import { useDeviceCaps } from "@/hooks/useDeviceCaps";

/** Subtle 3D tilt following the pointer. Disabled for touch/reduced-motion. */
export function Tilt({ children, className, max = 8 }: { children: ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { reducedMotion, finePointer } = useDeviceCaps();
  const on = finePointer && !reducedMotion;

  const move = (e: React.PointerEvent) => {
    if (!on || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.transform = `perspective(900px) rotateX(${(-y * max).toFixed(2)}deg) rotateY(${(x * max).toFixed(2)}deg)`;
    ref.current.style.setProperty("--mx", `${(x + 0.5) * 100}%`);
    ref.current.style.setProperty("--my", `${(y + 0.5) * 100}%`);
  };
  const leave = () => { if (ref.current) ref.current.style.transform = ""; };

  return (
    <div ref={ref} onPointerMove={move} onPointerLeave={leave} className={className} style={{ transition: "transform .25s ease-out", transformStyle: "preserve-3d" }}>
      {children}
    </div>
  );
}
