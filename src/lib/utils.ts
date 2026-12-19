export function cn(...c: (string | false | null | undefined)[]) {
  return c.filter(Boolean).join(" ");
}

/** Converts a YouTube/Vimeo watch URL to an embeddable one. Returns kind "file" for direct media. */
export function parseVideo(url: string): { kind: "embed" | "file"; src: string } | null {
  if (!url) return null;
  try {
    const u = new URL(url, "http://x");
    if (/youtube\.com$|youtube-nocookie\.com$/.test(u.hostname.replace(/^www\./, ""))) {
      const id = u.pathname.startsWith("/embed/") ? u.pathname.split("/")[2] : u.searchParams.get("v");
      if (id) return { kind: "embed", src: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0` };
    }
    if (u.hostname === "youtu.be") return { kind: "embed", src: `https://www.youtube-nocookie.com/embed/${u.pathname.slice(1)}?autoplay=1&rel=0` };
    if (u.hostname.includes("vimeo.com")) {
      const id = u.pathname.split("/").filter(Boolean).pop();
      if (id) return { kind: "embed", src: `https://player.vimeo.com/video/${id}?autoplay=1` };
    }
  } catch {
    return null;
  }
  return { kind: "file", src: url };
}
