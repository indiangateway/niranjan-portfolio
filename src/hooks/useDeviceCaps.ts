"use client";
import { useEffect, useState } from "react";

export interface Caps { reducedMotion: boolean; lowPower: boolean; finePointer: boolean; ready: boolean }

/** Detects reduced-motion, low-power/mobile devices and fine pointers (for the custom cursor / heavy effects). */
export function useDeviceCaps(): Caps {
  const [caps, setCaps] = useState<Caps>({ reducedMotion: false, lowPower: false, finePointer: false, ready: false });
  useEffect(() => {
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fp = window.matchMedia("(hover: hover) and (pointer: fine)");
    const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
    const update = () =>
      setCaps({
        reducedMotion: rm.matches,
        finePointer: fp.matches,
        lowPower:
          window.innerWidth < 768 ||
          (nav.deviceMemory !== undefined && nav.deviceMemory <= 4) ||
          (navigator.hardwareConcurrency !== undefined && navigator.hardwareConcurrency <= 4) ||
          !!nav.connection?.saveData,
        ready: true,
      });
    update();
    rm.addEventListener("change", update);
    fp.addEventListener("change", update);
    window.addEventListener("resize", update);
    return () => {
      rm.removeEventListener("change", update);
      fp.removeEventListener("change", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return caps;
}
