"use client";
import { Play } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { siteConfig } from "@/config/portfolio";
import { parseVideo } from "@/lib/utils";
import { Modal } from "../ui/Modal";
import { Reveal, SectionHeader } from "../ui/Reveal";

export function Showreel() {
  const [open, setOpen] = useState(false);
  const video = parseVideo(siteConfig.showreel.videoUrl);

  return (
    <section id="showreel" className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeader eyebrow="Showreel" title="MY CREATIVE SHOWREEL" sub="A Journey Through Creativity, Modeling, Animation & Visual Storytelling." />
        <Reveal>
          <button onClick={() => setOpen(true)} aria-label="Play showreel" data-cursor className="group relative block w-full aspect-video overflow-hidden rounded-3xl border border-line bg-card">
            <Image src={siteConfig.showreel.thumbnail} alt="Showreel thumbnail placeholder" fill sizes="(max-width:1280px) 100vw, 1200px" className="object-cover transition-transform duration-1000 group-hover:scale-105" />
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition" />
            <span className="absolute inset-0 grid place-items-center">
              <span className="relative grid size-20 md:size-28 place-items-center rounded-full bg-accent text-accent-ink transition group-hover:scale-110">
                <span className="absolute inset-0 rounded-full bg-accent/50 animate-ping" aria-hidden />
                <Play className="relative ml-1" size={34} fill="currentColor" aria-hidden />
              </span>
            </span>
            {!video && <span className="absolute bottom-4 left-4 rounded-full bg-black/60 px-3 py-1 text-[10px] tracking-[0.2em] text-white">PLACEHOLDER · ADD VIDEO URL</span>}
          </button>
        </Reveal>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} label="Showreel video">
        <div className="min-h-svh grid place-items-center p-4 md:p-12">
          <div className="w-full max-w-6xl aspect-video bg-black rounded-2xl overflow-hidden grid place-items-center">
            {!video ? (
              <p className="px-6 text-center text-white/80 text-sm md:text-base">
                No showreel video is set yet.<br />Add a YouTube, Vimeo or .mp4 URL to <code className="text-accent">showreel.videoUrl</code> in <code className="text-accent">src/config/portfolio.ts</code>.
              </p>
            ) : video.kind === "embed" ? (
              <iframe src={video.src} title="Showreel" className="size-full" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
            ) : (
              <video src={video.src} controls autoPlay playsInline className="size-full" />
            )}
          </div>
        </div>
      </Modal>
    </section>
  );
}
