export interface Software {
  name: string;
  /** Short monogram used in the badge (recognisable app-icon style, not an official logo file). */
  mark: string;
  color: string;
  /** Typical use of the tool in a 3D pipeline (shown under the name). */
  use: string;
}
export interface SkillGroup {
  title: string;
  caption: string;
  items: Software[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: "3D Software",
    caption: "Modeling · Sculpting · Animation · Rendering",
    items: [
      { name: "Autodesk Maya", mark: "M", color: "#37A5CC", use: "Modeling, rigging & animation" },
      { name: "ZBrush", mark: "Z", color: "#E5332A", use: "Digital sculpting" },
      { name: "Autodesk 3ds Max", mark: "3", color: "#0696D7", use: "Modeling & visualization" },
      { name: "SketchUp", mark: "S", color: "#2F7FC1", use: "Layout & architectural modeling" },
      { name: "Cinema 4D", mark: "C4", color: "#3A55D6", use: "Motion & 3D design" },
    ],
  },
  {
    title: "Adobe Creative Suite",
    caption: "Concept · Texturing · Compositing · Editing",
    items: [
      { name: "Adobe Photoshop", mark: "Ps", color: "#31A8FF", use: "Concept art & texturing" },
      { name: "Adobe Illustrator", mark: "Ai", color: "#FF9A00", use: "Vector & design work" },
      { name: "Adobe After Effects", mark: "Ae", color: "#9999FF", use: "VFX, motion & compositing" },
      { name: "Adobe Premiere Pro", mark: "Pr", color: "#9999FF", use: "Video editing" },
      { name: "Adobe Substance", mark: "Sb", color: "#FF5A1F", use: "Materials & texturing" },
    ],
  },
];
