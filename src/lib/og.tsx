import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

/** 1200×630 social preview card (used by opengraph-image and twitter-image). */
export function renderOg() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "linear-gradient(135deg,#0b0d12 0%,#08090D 60%,#16200a 100%)", color: "#fff", fontFamily: "sans-serif", position: "relative" }}>
        <div style={{ position: "absolute", right: -120, top: -120, width: 560, height: 560, borderRadius: 9999, background: "radial-gradient(circle at 35% 30%, #ffffff 0%, #B8FF4A 28%, #1a2408 70%, #08090D 100%)", opacity: 0.85, display: "flex" }} />
        <svg width="96" height="96" viewBox="0 0 64 64" fill="none"><path d="M32 4 56.2 18 32 32 7.8 18Z" fill="#B8FF4A"/><path d="M7.8 18 32 32V60L7.8 46Z" fill="#7fb02a"/><path d="M56.2 18 32 32V60L56.2 46Z" fill="#4d6c1a"/><g transform="translate(7.8 18) matrix(1 .577 0 1 0 0)" stroke="#08090D" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5.5 22.5V8l13 14.5V8"/></g><g transform="translate(32 32) matrix(1 -.577 0 1 0 0)" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5.5 6v16.5M18.5 6 6.5 15M10.5 13l8 9.5"/></g></svg>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 112, fontWeight: 800, lineHeight: 0.95, letterSpacing: -2, color: "#fff", textShadow: "4px 4px 0 #8fc233, 8px 8px 0 #5d8420, 12px 12px 0 #3c5614, 18px 20px 26px rgba(0,0,0,.6)" }}>NIRANJAN KUMAR</div>
          <div style={{ display: "flex", marginTop: 28, fontSize: 34, letterSpacing: 5, color: "#B8FF4A", fontWeight: 700 }}>3D GENERALIST · ARTIST · ANIMATION SPECIALIST</div>
          <div style={{ display: "flex", marginTop: 20, fontSize: 28, color: "rgba(255,255,255,.7)" }}>20+ years · Modeling · Sculpting · Animation · Lighting · VFX — Pune, India</div>
        </div>
      </div>
    ),
    ogSize,
  );
}
