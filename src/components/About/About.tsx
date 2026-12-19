import Image from "next/image";
import { siteConfig } from "@/config/portfolio";
import { Counter } from "../ui/Counter";
import { Reveal, SectionHeader } from "../ui/Reveal";

const stats = [
  { to: new Date().getFullYear() - siteConfig.careerStartYear, suffix: "+", label: "Years Experience" },
  { to: 12, suffix: "", label: "Creative Disciplines" },
  { to: 4, suffix: "", label: "Professional Studios & Academies" },
];

export function About() {
  return (
    <section id="about" className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8 grid lg:grid-cols-[5fr_6fr] gap-12 lg:gap-20 items-center">
        <Reveal>
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div className="absolute -inset-3 rounded-[2rem] bg-accent/20 blur-2xl" aria-hidden />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-line bg-card">
              <Image src={siteConfig.portrait.src} alt={siteConfig.portrait.alt} fill priority sizes="(max-width:1024px) 90vw, 40vw" quality={90} className="object-cover object-[50%_30%]" />
            </div>
            <div className="absolute -bottom-5 -right-2 sm:-right-5 glass rounded-2xl px-5 py-4">
              <div className="font-display text-3xl font-bold text-accent">2006</div>
              <div className="text-[10px] tracking-[0.3em] text-muted">– PRESENT</div>
            </div>
          </div>
        </Reveal>

        <div>
          <SectionHeader eyebrow="01 — Profile" title="ABOUT THE ARTIST" />
          <div className="space-y-5 text-muted text-base md:text-lg leading-relaxed max-w-2xl">
            <Reveal><p>I am Niranjan Kumar, an experienced 3D Generalist and Creative Artist with professional experience spanning from 2006 to the present.</p></Reveal>
            <Reveal delay={0.08}><p>My creative expertise includes 3D Modeling, Character Design, Animation, Lighting, Digital Sculpting, Rigging, Concept Designing and Visual Effects.</p></Reveal>
            <Reveal delay={0.16}><p>Over the years, I have worked with leading animation and creative education organizations, developing creative skills and contributing to visual production and animation projects.</p></Reveal>
            <Reveal delay={0.24}><p className="text-fg font-medium">My passion is transforming creative concepts into visually compelling digital experiences.</p></Reveal>
          </div>
          <dl className="mt-12 grid grid-cols-3 gap-3 sm:gap-6">
            {stats.map((s) => (
              <Reveal key={s.label}>
                <div className="rounded-2xl border border-line bg-card p-4 sm:p-6 h-full">
                  <dd className="font-display text-3xl sm:text-5xl font-bold text-accent"><Counter to={s.to} suffix={s.suffix} /></dd>
                  <dt className="mt-2 text-[10px] sm:text-xs tracking-widest uppercase text-muted">{s.label}</dt>
                </div>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
