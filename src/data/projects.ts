export type Category =
  | "3D Modeling" | "Character Design" | "Animation" | "Digital Sculpting"
  | "Lighting & Rendering" | "Concept Art" | "VFX & Motion Graphics" | "Environment Design";

export const categories: ("All Projects" | Category)[] = [
  "All Projects", "3D Modeling", "Character Design", "Animation", "Digital Sculpting",
  "Lighting & Rendering", "Concept Art", "VFX & Motion Graphics", "Environment Design",
];

export interface Project {
  id: string;
  title: string;
  category: Category;
  /** Replace with real artwork path, e.g. "/projects/robot.jpg". */
  image: string;
  /** Optional video: direct .mp4 or YouTube/Vimeo embed URL. */
  video?: string;
  description: string;
  tools: string[];
  /** Flip to false once a real, verified work is uploaded. */
  demo: boolean;
  /** Taller card in the masonry grid. */
  tall?: boolean;
}

const D = "Demo concept for layout purposes — not a verified client project. Replace with real artwork and description.";

export const projects: Project[] = [
  { id: "robot", title: "Futuristic Robot Character", category: "Character Design", image: "/projects/robot.svg", tall: true, tools: ["Maya", "ZBrush"], description: D, demo: true },
  { id: "creature", title: "Fantasy Creature Sculpt", category: "Digital Sculpting", image: "/projects/creature.svg", tools: ["ZBrush"], description: D, demo: true },
  { id: "environment", title: "Cinematic 3D Environment", category: "Environment Design", image: "/projects/environment.svg", tools: ["Maya", "Photoshop"], description: D, demo: true },
  { id: "human", title: "Realistic Human Character", category: "Character Design", image: "/projects/human.svg", tall: true, tools: ["ZBrush", "Maya"], description: D, demo: true },
  { id: "spaceship", title: "Sci-Fi Spaceship Design", category: "3D Modeling", image: "/projects/spaceship.svg", tools: ["3ds Max"], description: D, demo: true },
  { id: "product", title: "Abstract 3D Product Visualization", category: "Lighting & Rendering", image: "/projects/product.svg", tools: ["Cinema 4D"], description: D, demo: true },
  { id: "warrior", title: "Fantasy Warrior Character", category: "Concept Art", image: "/projects/warrior.svg", tall: true, tools: ["Photoshop", "ZBrush"], description: D, demo: true },
  { id: "architecture", title: "Architectural 3D Visualization", category: "Environment Design", image: "/projects/architecture.svg", tools: ["SketchUp", "3ds Max"], description: D, demo: true },
  { id: "lighting", title: "Cinematic Lighting Study", category: "Lighting & Rendering", image: "/projects/lighting.svg", tools: ["Maya"], description: D, demo: true },
  { id: "motion", title: "Motion Graphics Experiment", category: "VFX & Motion Graphics", image: "/projects/motion.svg", tall: true, tools: ["After Effects", "Cinema 4D"], description: D, demo: true },
  { id: "mechanical", title: "Mechanical 3D Modeling", category: "3D Modeling", image: "/projects/mechanical.svg", tools: ["Maya"], description: D, demo: true },
  { id: "animation", title: "3D Character Animation", category: "Animation", image: "/projects/animation.svg", tools: ["Maya"], description: D, demo: true },
];
