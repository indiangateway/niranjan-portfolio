"use client";
import { ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import type { Project } from "@/data/projects";
import { parseVideo } from "@/lib/utils";
import { Modal } from "../ui/Modal";

export function ProjectModal({ list, index, onClose, onNav }: { list: Project[]; index: number; onClose: () => void; onNav: (i: number) => void }) {
  const p = index >= 0 ? list[index] : null;
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");
  useEffect(() => setZoom(false), [p?.id]);

  useEffect(() => {
    if (!p) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") onNav((index + 1) % list.length);
      if (e.key === "ArrowLeft") onNav((index - 1 + list.length) % list.length);
    };
    document.addEventListener("keydown", k);
    return () => document.removeEventListener("keydown", k);
  }, [p, index, list.length, onNav]);

  const video = p?.video ? parseVideo(p.video) : null;

  return (
    <Modal open={!!p} onClose={onClose} label={p ? `Project: ${p.title}` : "Project"}>
      {p && (
        <div className="min-h-svh grid lg:grid-cols-[1fr_380px]">
          <div className="relative min-h-[55svh] lg:min-h-svh bg-black overflow-hidden">
            {video ? (
              video.kind === "embed"
                ? <iframe src={video.src} title={p.title} className="absolute inset-0 size-full" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
                : <video src={video.src} controls playsInline className="absolute inset-0 size-full object-contain" />
            ) : (
              <>
                <div className="absolute inset-0" style={{ cursor: zoom ? "zoom-out" : "zoom-in" }}
                  onClick={(e) => { const r = e.currentTarget.getBoundingClientRect(); setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`); setZoom((z) => !z); }}
                  onPointerMove={(e) => { if (!zoom) return; const r = e.currentTarget.getBoundingClientRect(); setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`); }}>
                  <Image src={p.image} alt={`${p.title} — demo placeholder artwork`} fill priority sizes="(max-width:1024px) 100vw, 70vw"
                    className="object-contain transition-transform duration-500 ease-out" style={{ transform: zoom ? "scale(2.2)" : "scale(1)", transformOrigin: origin }} />
                </div>
                <button onClick={() => setZoom((z) => !z)} aria-label={zoom ? "Zoom out" : "Zoom in"} aria-pressed={zoom}
                  className="absolute bottom-4 left-4 grid size-12 place-items-center rounded-full glass text-white hover:text-accent">
                  {zoom ? <ZoomOut size={20} /> : <ZoomIn size={20} />}
                </button>
              </>
            )}
            <div className="absolute bottom-4 right-4 flex gap-2">
              <button onClick={() => onNav((index - 1 + list.length) % list.length)} aria-label="Previous project" className="grid size-12 place-items-center rounded-full glass text-white hover:text-accent"><ChevronLeft /></button>
              <button onClick={() => onNav((index + 1) % list.length)} aria-label="Next project" className="grid size-12 place-items-center rounded-full glass text-white hover:text-accent"><ChevronRight /></button>
            </div>
          </div>

          <aside className="p-6 md:p-10 lg:pt-24">
            <p className="eyebrow">{p.category}</p>
            <h3 className="mt-3 font-display text-3xl md:text-4xl font-bold leading-tight">{p.title}</h3>
            {p.demo && <p className="mt-4 inline-block rounded-full border border-accent/50 text-accent px-3 py-1 text-[10px] tracking-[0.2em] font-semibold">DEMO CONCEPT · NOT A VERIFIED PROJECT</p>}
            <p className="mt-6 text-muted leading-relaxed">{p.description}</p>
            <h4 className="mt-8 text-xs tracking-[0.25em] text-muted">TOOLS</h4>
            <ul className="mt-3 flex flex-wrap gap-2">{p.tools.map((t) => <li key={t} className="rounded-full border border-line px-3 py-1 text-sm">{t}</li>)}</ul>
            <p className="mt-10 text-xs text-muted tabular-nums">{index + 1} / {list.length} · use ← → keys</p>
          </aside>
        </div>
      )}
    </Modal>
  );
}
