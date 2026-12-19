export type SocialKey = "facebook" | "x" | "instagram" | "youtube" | "whatsapp";

export interface SocialLink {
  key: SocialKey;
  label: string;
  /** Full profile URL. Empty string = placeholder (rendered disabled). Opens in a new tab. */
  url: string;
}

export const socialLinks: SocialLink[] = [
  { key: "facebook", label: "Facebook", url: "https://www.facebook.com/NiranjanDigitalArtist" },
  { key: "x", label: "X (Twitter)", url: "https://twitter.com/DigitalDreamFX1" },
  { key: "instagram", label: "Instagram", url: "https://www.instagram.com/_digital.dreams_/?hl=en" },
  { key: "youtube", label: "YouTube — Digital Dream FX", url: "https://www.youtube.com/@digitaldreamfx9831" },
  { key: "youtube", label: "YouTube — My Toonz Factory", url: "https://www.youtube.com/@mytoonzfactory1946/videos" },
  // WhatsApp link is derived from siteConfig.contact.whatsappNumber when url is empty.
  { key: "whatsapp", label: "WhatsApp", url: "" },
];
