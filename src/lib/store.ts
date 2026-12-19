import { randomUUID } from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { projects as seedProjects, type Project } from "@/data/projects";
import { experience as seedExperience, type ExperienceItem } from "@/data/experience";

/** File-based JSON store. Set DATA_DIR to a persistent disk in production. */
export const DATA_DIR = process.env.DATA_DIR ?? path.join(process.cwd(), ".data");
export const UPLOAD_DIR = path.join(DATA_DIR, "uploads");

export interface Message { id: string; name: string; email: string; subject: string; message: string; createdAt: string; read: boolean }

let chain: Promise<unknown> = Promise.resolve();
const locked = <T,>(fn: () => Promise<T>): Promise<T> => {
  const run = chain.then(fn, fn);
  chain = run.catch(() => undefined);
  return run;
};

async function readJson<T>(file: string, seed: T): Promise<T> {
  try { return JSON.parse(await fs.readFile(path.join(DATA_DIR, file), "utf8")) as T; }
  catch (e) { if ((e as NodeJS.ErrnoException).code === "ENOENT") return structuredClone(seed); throw e; }
}
async function writeJson(file: string, data: unknown) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const target = path.join(DATA_DIR, file), tmp = `${target}.${randomUUID()}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(data, null, 2));
  await fs.rename(tmp, target);
}

function collection<T extends { id: string }>(file: string, seed: T[], addToFront: boolean) {
  return {
    list: () => readJson<T[]>(file, seed),
    create: (item: Omit<T, "id">) => locked(async () => {
      const all = await readJson<T[]>(file, seed);
      const row = { ...item, id: randomUUID() } as T;
      await writeJson(file, addToFront ? [row, ...all] : [...all, row]);
      return row;
    }),
    update: (id: string, patch: Partial<T>) => locked(async () => {
      const all = await readJson<T[]>(file, seed);
      const i = all.findIndex((x) => x.id === id);
      if (i < 0) return null;
      all[i] = { ...all[i], ...patch, id };
      await writeJson(file, all);
      return all[i];
    }),
    remove: (id: string) => locked(async () => {
      const all = await readJson<T[]>(file, seed);
      const next = all.filter((x) => x.id !== id);
      if (next.length === all.length) return false;
      await writeJson(file, next);
      return true;
    }),
  };
}

export const projectsDb = collection<Project>("projects.json", seedProjects, true);
export const experienceDb = collection<ExperienceItem>("experience.json", seedExperience, false);
export const messagesDb = collection<Message>("messages.json", [], true);

export async function listExperience() {
  return (await experienceDb.list()).sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}
