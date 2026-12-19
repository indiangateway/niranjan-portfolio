import { About } from "@/components/About/About";
import { Contact } from "@/components/Contact/Contact";
import { Education } from "@/components/Education/Education";
import { Experience } from "@/components/Experience/Experience";
import { Expertise } from "@/components/Expertise/Expertise";
import { Footer } from "@/components/Footer/Footer";
import { Header } from "@/components/Header/Header";
import { Hero } from "@/components/Hero/Hero";
import { Portfolio } from "@/components/Portfolio/Portfolio";
import { Process } from "@/components/Process/Process";
import { Showreel } from "@/components/Showreel/Showreel";
import { Skills } from "@/components/Skills/Skills";
import { Cursor } from "@/components/ui/Cursor";
import { Loader } from "@/components/ui/Loader";
import { buildJsonLd, jsonLdString } from "@/config/seo";
import { listExperience, projectsDb } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function Page() {
  const [projects, experience] = await Promise.all([projectsDb.list(), listExperience()]);
  return (
    <>
      <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[999] focus:bg-accent focus:text-accent-ink focus:px-4 focus:py-2 focus:rounded">Skip to content</a>
      <Loader />
      <Cursor />
      <Header />
      <main>
        <Hero />
        <About />
        <Expertise />
        <Skills />
        <Experience experience={experience} />
        <Education />
        <Portfolio projects={projects} />
        <Showreel />
        <Process />
        <Contact />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(buildJsonLd()) }} />
    </>
  );
}
