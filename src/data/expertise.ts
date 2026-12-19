export interface Expertise {
  title: string;
  description: string;
  icon: "box" | "user" | "film" | "hammer" | "sun" | "pencil" | "bone" | "sparkles" | "play" | "mountain" | "palette" | "layers";
}

export const expertise: Expertise[] = [
  { title: "3D Modeling", icon: "box", description: "Clean, production-ready hard-surface and organic models built with solid topology." },
  { title: "Character Modeling", icon: "user", description: "Believable characters, from stylised to realistic, designed for animation." },
  { title: "Character Animation", icon: "film", description: "Performance-driven motion with weight, timing and personality." },
  { title: "Digital Sculpting", icon: "hammer", description: "High-detail sculpts of creatures, characters and props." },
  { title: "Lighting & Rendering", icon: "sun", description: "Cinematic lighting setups that shape mood and guide the eye." },
  { title: "Concept Designing", icon: "pencil", description: "Turning ideas and references into strong visual directions." },
  { title: "Character Rigging", icon: "bone", description: "Reliable, animator-friendly rigs and controls." },
  { title: "Visual Effects", icon: "sparkles", description: "Effects that integrate seamlessly into the shot." },
  { title: "Motion Graphics", icon: "play", description: "Dynamic motion design for titles, promos and explainers." },
  { title: "Environment Design", icon: "mountain", description: "Immersive worlds and sets with atmosphere and scale." },
  { title: "Texturing & Shading", icon: "palette", description: "Materials and textures that sell surface, wear and realism." },
  { title: "Compositing", icon: "layers", description: "Bringing render passes together into a polished final frame." },
];
