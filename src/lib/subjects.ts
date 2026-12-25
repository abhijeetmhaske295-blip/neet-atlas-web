export type SubjectId = "physics" | "chemistry" | "biology";

export interface ChapterItem {
  slug: string;
  title: string;
  classLevel: 11 | 12;
  branch?: string;
  isHighYield: boolean;
  questionCount: number;
}

export interface SubjectData {
  id: SubjectId;
  name: string;
  description: string;
  colorVar: string;
  branches?: string[];
  chapters: ChapterItem[];
}

export const SUBJECTS: SubjectData[] = [
  {
    id: "physics",
    name: "Physics",
    description: "Mechanics, electromagnetism, optics, and modern physics.",
    colorVar: "var(--physics)",
    chapters: [
      { slug: "electrostatics", title: "Electrostatics & Capacitance", classLevel: 12, isHighYield: true, questionCount: 0 },
      { slug: "current-electricity", title: "Current Electricity", classLevel: 12, isHighYield: true, questionCount: 0 },
      { slug: "ray-wave-optics", title: "Ray & Wave Optics", classLevel: 12, isHighYield: true, questionCount: 0 },
      { slug: "laws-of-motion", title: "Laws of Motion", classLevel: 11, isHighYield: false, questionCount: 0 },
    ],
  },
  {
    id: "chemistry",
    name: "Chemistry",
    description: "Organized into Physical, Organic, and Inorganic branches.",
    colorVar: "var(--chemistry)",
    branches: ["Physical", "Organic", "Inorganic"],
    chapters: [
      { slug: "thermodynamics", title: "Thermodynamics", classLevel: 11, branch: "Physical", isHighYield: true, questionCount: 0 },
      { slug: "equilibrium", title: "Chemical & Ionic Equilibrium", classLevel: 11, branch: "Physical", isHighYield: true, questionCount: 0 },
      { slug: "goc", title: "General Organic Chemistry (GOC)", classLevel: 11, branch: "Organic", isHighYield: true, questionCount: 0 },
      { slug: "hydrocarbons", title: "Hydrocarbons", classLevel: 11, branch: "Organic", isHighYield: false, questionCount: 0 },
      { slug: "chemical-bonding", title: "Chemical Bonding & Structure", classLevel: 11, branch: "Inorganic", isHighYield: true, questionCount: 0 },
      { slug: "coordination-compounds", title: "Coordination Compounds", classLevel: 12, branch: "Inorganic", isHighYield: true, questionCount: 0 },
    ],
  },
  {
    id: "biology",
    name: "Biology",
    description: "NCERT-grounded Botany and Zoology chapters.",
    colorVar: "var(--biology)",
    branches: ["Botany", "Zoology"],
    chapters: [
      { slug: "cell-cycle", title: "Cell Cycle & Cell Division", classLevel: 11, branch: "Botany", isHighYield: true, questionCount: 0 },
      { slug: "molecular-inheritance", title: "Molecular Basis of Inheritance", classLevel: 12, branch: "Botany", isHighYield: true, questionCount: 0 },
      { slug: "breathing-exchange", title: "Breathing & Exchange of Gases", classLevel: 11, branch: "Zoology", isHighYield: true, questionCount: 0 },
      { slug: "body-fluids", title: "Body Fluids & Circulation", classLevel: 11, branch: "Zoology", isHighYield: true, questionCount: 0 },
    ],
  },
];
