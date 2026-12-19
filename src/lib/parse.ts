import { categories, type Category, type Project } from "@/data/projects";
import type { ExperienceItem } from "@/data/experience";
import { safeUrl, str } from "./api";

type R<T> = { value: T } | { error: string };

export function parseProject(b: unknown): R<Omit<Project, "id">> {
  const o = (b ?? {}) as Record<string, unknown>;
  const title = str(o.title, 120);
  if (!title) return { error: "Title is required." };
  const category = categories.find((c) => c === o.category && c !== "All Projects") as Category | undefined;
  if (!category) return { error: "Choose a valid category." };
  const image = safeUrl(o.image);
  if (!image) return { error: "A cover image is required (upload one or paste an https URL)." };
  const video = safeUrl(o.video);
  if (o.video && !video) return { error: "Video must be an uploaded file or an http(s) URL." };
  const tools = (Array.isArray(o.tools) ? o.tools : String(o.tools ?? "").split(","))
    .map((t) => str(t, 40)).filter(Boolean).slice(0, 12);
  return { value: { title, category, image, video: video || undefined, description: str(o.description, 3000), tools, demo: !!o.demo, tall: !!o.tall } };
}

export function parseExperience(b: unknown): R<Omit<ExperienceItem, "id">> {
  const o = (b ?? {}) as Record<string, unknown>;
  const company = str(o.company, 120), period = str(o.period, 60);
  if (!company || !period) return { error: "Company and period are required." };
  const logo = safeUrl(o.logo);
  return { value: { company, period, role: str(o.role, 120), description: str(o.description, 2000), logo: logo || undefined, order: Number.isFinite(Number(o.order)) ? Number(o.order) : 0 } };
}
