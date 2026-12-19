import { siteConfig } from "./portfolio";
import { socialLinks } from "./social";

/**
 * Relevant search terms only (Google ignores the keywords meta tag, but Bing/Yandex and
 * other crawlers still read it, and it documents the target topics). Avoid stuffing.
 */
export const keywords = [
  "Niranjan Kumar",
  "Niranjan Kumar 3D artist",
  "3D artist Pune",
  "3D generalist India",
  "3D animator Pune",
  "freelance 3D artist India",
  "hire 3D artist",
  "3D modeling",
  "character modeling",
  "character animation",
  "digital sculpting ZBrush",
  "Maya animator",
  "3ds Max artist",
  "Cinema 4D artist",
  "3D rigging",
  "lighting and rendering",
  "VFX artist",
  "motion graphics artist",
  "3D environment design",
  "texturing and shading",
  "concept art",
  "compositing",
  "animation trainer",
  "3D portfolio",
  "3D showreel",
  "Digital Dream FX",
];

export const knowsAbout = [
  "3D Modeling", "Character Modeling", "Character Animation", "Digital Sculpting", "Lighting and Rendering",
  "Concept Design", "Character Rigging", "Visual Effects", "Motion Graphics", "Environment Design",
  "Texturing and Shading", "Compositing", "Autodesk Maya", "ZBrush", "Autodesk 3ds Max", "Cinema 4D",
  "Adobe Photoshop", "Adobe After Effects",
];

export const absoluteUrl = (path = "/") => new URL(path, siteConfig.siteUrl).toString();

export const sameAs = () => socialLinks.map((s) => s.url).filter((u) => /^https?:\/\//.test(u));

/** Safe JSON for inline <script type="application/ld+json">. */
export const jsonLdString = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");

export function buildJsonLd() {
  const { contact } = siteConfig;
  const personId = `${absoluteUrl("/")}#person`;
  const siteId = `${absoluteUrl("/")}#website`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: siteConfig.name,
        jobTitle: "Senior 3D Artist & 3D Generalist",
        description: siteConfig.seo.description,
        url: absoluteUrl("/"),
        image: absoluteUrl(siteConfig.portrait.src),
        ...(contact.email && { email: contact.email }),
        ...(contact.phone && { telephone: contact.phone }),
        address: { "@type": "PostalAddress", addressLocality: "Pune", addressRegion: "Maharashtra", addressCountry: "IN" },
        worksFor: { "@type": "Organization", name: "Framebox" },
        knowsAbout,
        sameAs: sameAs(),
      },
      {
        "@type": "WebSite",
        "@id": siteId,
        url: absoluteUrl("/"),
        name: `${siteConfig.name} — 3D Artist Portfolio`,
        inLanguage: "en-IN",
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": `${absoluteUrl("/")}#profile`,
        url: absoluteUrl("/"),
        name: siteConfig.seo.title,
        description: siteConfig.seo.description,
        isPartOf: { "@id": siteId },
        mainEntity: { "@id": personId },
        inLanguage: "en-IN",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") }],
      },
    ],
  };
}
