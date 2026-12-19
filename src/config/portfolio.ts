/**
 * Central, editable site configuration.
 * Anything marked EDIT ME is intentionally left blank/placeholder — nothing here is invented.
 */
/** Accepts "example.com" or "https://example.com/" and always returns "https://example.com". */
function normalizeSiteUrl(raw?: string) {
  const v = (raw ?? "").trim().replace(/\/+$/, "");
  if (!v) return "http://localhost:3000";
  return /^https?:\/\//i.test(v) ? v : `https://${v}`;
}

export const siteConfig = {
  name: "Niranjan Kumar",
  shortName: "NK.",
  title: "Senior 3D Artist | 3D Generalist | Animation & Visual Design Specialist",
  tagline: "Bringing Imagination to Life Through 3D Art, Animation & Visual Storytelling.",
  heroSubtitle: "3D GENERALIST | ARTIST | ANIMATION SPECIALIST",
  heroDescription:
    "Transforming Ideas Into Extraordinary Visual Experiences Through 3D Modeling, Animation, Digital Sculpting and Cinematic Lighting.",
  /** Website credit shown in the footer. EDIT ME: set url to the Webcodes Technologies website (empty = plain text). */
  credit: { name: "Webcodes Technologies", url: "" },
  location: "Bagoli, Pune, Maharashtra, India",
  careerStartYear: 2006,
  /** Set to your deployed domain for correct canonical/OG/sitemap URLs. */
  siteUrl: normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL),
  seo: {
    title: "Niranjan Kumar | Professional 3D Generalist & Animation Artist",
    description:
      "Explore the creative portfolio of Niranjan Kumar, an experienced 3D Generalist specializing in 3D Modeling, Animation, Digital Sculpting, Lighting, Rigging and Concept Design.",
  },
  contact: {
    /** EDIT ME: public contact email (leave "" to hide the mailto link). */
    email: "niranjan.dream01@gmail.com",
    /** EDIT ME: WhatsApp number in international format, digits only, e.g. "919XXXXXXXXX". */
    whatsappNumber: "918149332245",
    /** EDIT ME: phone shown on the page (leave "" to hide). */
    phone: "+91 81493 32245",
    /**
     * Contact form endpoint. Defaults to the built-in route (/api/contact), which forwards to
     * CONTACT_WEBHOOK_URL if set, or returns 501 "not configured". The UI never shows a
     * success state unless the endpoint responds with a 2xx.
     */
    formEndpoint: "/api/contact",
  },
  /** EDIT ME: path to the resume PDF placed in /public (e.g. "/resume.pdf"). Empty = button shows "coming soon". */
  resumeUrl: "",
  showreel: {
    /** EDIT ME: YouTube/Vimeo embed URL or direct .mp4 URL. Empty = placeholder state. */
    videoUrl: "/projects/permotionol-video.mp4",
    /** EDIT ME: thumbnail image path (e.g. "/showreel-thumb.jpg"). Falls back to a generated placeholder. */
    thumbnail: "/showreel-thumb.jpg",
  },
  portrait: {
    /** EDIT ME: replace with a real portrait, e.g. "/portrait.jpg". */
    src: "/portrait.jpg",
    alt: "Portrait of Niranjan Kumar, 3D Generalist and Animation Artist",
  },
};

export const navItems = [
  { id: "about", label: "About" },
  { id: "expertise", label: "Expertise" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "portfolio", label: "Portfolio" },
  { id: "showreel", label: "Showreel" },
  { id: "contact", label: "Contact" },
] as const;
