export interface ExperienceItem {
  id: string;
  period: string;
  company: string;
  /** Verified role title — editable in the admin panel. */
  role: string;
  description: string;
  logo?: string;
  /** Sort order (ascending). */
  order: number;
}

const PLACEHOLDER = "Role and responsibilities to be added — editable from the admin panel.";

/** Seed data used until the first save in the admin panel. */
export const experience: ExperienceItem[] = [
  { id: "seed-aptech", order: 1, period: "2008 – 2013", company: "Aptech Limited", role: "", description: PLACEHOLDER },
  { id: "seed-arena", order: 2, period: "2013 – 2015", company: "Arena Animation", role: "", description: PLACEHOLDER },
  { id: "seed-reliance", order: 3, period: "2015 – 2023", company: "Reliance Animation Academy", role: "", description: PLACEHOLDER },
  { id: "seed-framebox", order: 4, period: "2023 – Present", company: "Framebox", role: "", description: PLACEHOLDER },
];
