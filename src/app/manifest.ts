import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/portfolio";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.seo.title,
    short_name: "Niranjan Kumar",
    description: siteConfig.seo.description,
    start_url: "/",
    display: "standalone",
    background_color: "#08090D",
    theme_color: "#08090D",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" }],
  };
}
