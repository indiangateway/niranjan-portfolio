import { cn } from "@/lib/utils";

/**
 * Brand mark: an isometric 3D cube (the artist's craft) carrying the monogram "N" + "K" on its two
 * front faces. Colours follow the theme accent.
 */
export function LogoMark({ size = 40, className }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} className={cn("shrink-0", className)} aria-hidden fill="none">
      <path d="M32 4 56.2 18 32 32 7.8 18Z" style={{ fill: "var(--accent)" }} />
      <path d="M7.8 18 32 32V60L7.8 46Z" style={{ fill: "color-mix(in srgb, var(--accent) 68%, #000)" }} />
      <path d="M56.2 18 32 32V60L56.2 46Z" style={{ fill: "color-mix(in srgb, var(--accent) 42%, #000)" }} />
      <path d="M32 4 56.2 18V46L32 60 7.8 46V18Z M7.8 18 32 32 56.2 18 M32 32V60" stroke="rgba(255,255,255,.55)" strokeWidth="1" strokeLinejoin="round" />
      <g transform="translate(7.8 18) matrix(1 .577 0 1 0 0)" stroke="#08090D" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5.5 22.5V8l13 14.500V8" />
      </g>
      <g transform="translate(32 32) matrix(1 -.577 0 1 0 0)" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5.500 6v16.500M18.500 6 6.500 15M10.500 13l8 9.500" />
      </g>
    </svg>
  );
}

/**
 * Full lockup: 3D cube merged with a two-line 3D-extruded wordmark (NIRANJAN / KUMAR).
 * The wordmark is sized from the cube so both always line up.
 */
export function Logo({ size = 44, tagline = false, stacked = false, hideTextOnMobile = true, className }: {
  size?: number; tagline?: boolean; stacked?: boolean; hideTextOnMobile?: boolean; className?: string;
}) {
  const fs = stacked ? size * 0.42 : size * 0.4;
  return (
    <span className={cn("group inline-flex items-center", stacked ? "flex-col gap-4" : "gap-2.5", className)}>
      <LogoMark size={size} className="drop-shadow-[0_8px_14px_rgba(0,0,0,.35)] transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:rotate-[6deg] group-hover:scale-105" />
      <span className={cn("logo3d whitespace-nowrap pr-1 pb-1", stacked && "text-center", hideTextOnMobile && !stacked && "hidden sm:block")} style={{ fontSize: fs, ["--d0" as string]: size < 60 ? "0.026em" : "0.045em", ["--d1" as string]: size < 60 ? "0.04em" : "0.07em" }}>
        <span className="logo3d-a">Niranjan</span>
        <span className="logo3d-b">Kumar</span>
        {tagline && <span className="mt-2.5 block text-[0.34em] font-semibold tracking-[0.42em] text-muted" style={{ textShadow: "none" }}>3D ARTIST · ANIMATION</span>}
      </span>
    </span>
  );
}
