import { ChapterContentSchema, type ChapterContent } from "@/types/content";

const RAW_CHAPTERS: ChapterContent[] = [
  {
    slug: "electrostatics",
    subject: "physics",
    title: "Electrostatics & Capacitance",
    classLevel: 12,
    isHighYield: true,
    shortNotes: [
      {
        heading: "Coulomb’s Law & Superposition",
        body: "The electrostatic force between two point charges acts along the line joining them and follows the inverse-square law. When multiple charges act on one charge, the net force is the vector sum of individual forces.",
        keyPoint: "In a medium of dielectric constant $K$, the force reduces to $F_{\\text{med}} = F_0 / K$.",
      },
      {
        heading: "Gauss’s Law & Conducting Shells",
        body: "Net electric flux through any closed Gaussian surface depends solely on the enclosed charge $q_{\\text{enc}}$. Inside a hollow conducting shell of radius $R$, electric field is zero while potential equals the surface potential.",
        keyPoint: "Remember: $E = 0$ inside a shell, yet $V = kQ/R$ (constant, non-zero).",
      },
      {
        heading: "Dielectrics in Capacitors",
        body: "Inserting a dielectric slab of constant $K$ increases capacitance by $K$ times. Always check whether the battery stays connected ($V$ constant) or is disconnected ($Q$ constant).",
        keyPoint: "Battery disconnected → $Q$ same, $V \\rightarrow V/K$, $U \\rightarrow U/K$.",
      },
    ],
    cheatSheet: {
      formulas: [
        { label: "Coulomb Force", tex: "F = \\frac{1}{4\\pi\\varepsilon_0}\\frac{|q_1 q_2|}{r^2}", note: "k = 9 × 10⁹ N·m²/C²" },
        { label: "Gauss’s Law", tex: "\\Phi_E = \\oint \\vec{E}\\cdot d\\vec{A} = \\frac{q_{\\text{enc}}}{\\varepsilon_0}", note: "Closed surface only" },
        { label: "Parallel Plate Capacitor", tex: "C = \\frac{K\\varepsilon_0 A}{d}", note: "Full slab insertion" },
        { label: "Stored Energy", tex: "U = \\frac{1}{2}CV^2 = \\frac{Q^2}{2C}", note: "Use Q²/2C if isolated" },
      ],
      quickTable: {
        headers: ["Geometry", "Inside (r < R)", "Outside (r > R)"],
        rows: [
          ["Hollow conducting shell", "E = 0", "E = kQ / r²"],
          ["Solid non-conducting sphere", "E = kQr / R³", "E = kQ / r²"],
          ["Infinite thin sheet", "—", "E = σ / (2ε₀)"],
        ],
      },
    },
    ncertRef: {
      bookTitle: "NCERT Class 12 Physics — Part I",
      chapterLabel: "Chapters 1 & 2 (Electric Charges, Potential & Capacitance)",
      officialUrl: "https://ncert.nic.in/textbook.php",
      focusPoints: [
        "Electric field line properties and dipole torque/equilibrium graphs",
        "Work done in moving a charge on an equipotential surface",
        "Energy loss when two charged capacitors are connected in parallel",
      ],
    },
  },
  {
    slug: "thermodynamics",
    subject: "chemistry",
    branch: "Physical",
    title: "Thermodynamics",
    classLevel: 11,
    isHighYield: true,
    shortNotes: [
      {
        heading: "First Law & IUPAC Sign Convention",
        body: "Chemistry defines work done on the system as positive ($+w$) and work done by the system as negative ($-w$). Internal energy change is $\\Delta U = q + w$.",
        keyPoint: "For isothermal ideal gas expansion, $\\Delta U = 0$ so $q = -w$.",
      },
      {
        heading: "Enthalpy vs Internal Energy",
        body: "At constant pressure, heat change equals enthalpy change $\\Delta H$. Relate it to internal energy using only the change in gaseous moles $\\Delta n_g$.",
        keyPoint: "$\\Delta H = \\Delta U + \\Delta n_g RT$ (ignore solids and pure liquids).",
      },
      {
        heading: "Gibbs Energy & Spontaneity",
        body: "At constant $T$ and $P$, a process is spontaneous strictly when $\\Delta G < 0$. Equilibrium is reached when $\\Delta G = 0$.",
        keyPoint: "If $\\Delta H > 0$ and $\\Delta S > 0$, reaction is spontaneous only at high $T$.",
      },
    ],
    cheatSheet: {
      formulas: [
        { label: "First Law (IUPAC)", tex: "\\Delta U = q + w", note: "w = −PₑₓₜΔV for expansion" },
        { label: "Enthalpy Relation", tex: "\\Delta H = \\Delta U + \\Delta n_g RT", note: "Gaseous moles only" },
        { label: "Gibbs Criterion", tex: "\\Delta G = \\Delta H - T\\Delta S", note: "Spontaneous if ΔG < 0" },
        { label: "Equilibrium Link", tex: "\\Delta G^\\circ = -2.303 RT \\log_{10} K", note: "At standard state" },
      ],
    },
    ncertRef: {
      bookTitle: "NCERT Class 11 Chemistry — Part I",
      chapterLabel: "Unit: Thermodynamics",
      officialUrl: "https://ncert.nic.in/textbook.php",
      focusPoints: [
        "Extensive vs intensive properties table",
        "Hess’s law enthalpy cycle numericals",
        "Sign table for ΔH, ΔS, and ΔG across temperatures",
      ],
    },
  },
  {
    slug: "cell-cycle",
    subject: "biology",
    branch: "Botany",
    title: "Cell Cycle & Cell Division",
    classLevel: 11,
    isHighYield: true,
    shortNotes: [
      {
        heading: "Interphase & S-Phase Tracking",
        body: "Interphase covers over 95% of total cell cycle duration ($G_1$, $S$, $G_2$). During S-phase, DNA content doubles from $2C$ to $4C$, while chromosome number ($2n$) stays unchanged.",
        keyPoint: "Common trap: $(2n, 2C) \\rightarrow (2n, 4C)$ after S-phase.",
      },
      {
        heading: "Meiosis I Prophase Substages",
        body: "Sequence: Leptotene (compaction) → Zygotene (synapsis) → Pachytene (crossing over via recombinase) → Diplotene (chiasmata visible) → Diakinesis (terminalisation).",
        keyPoint: "Recombination nodules appear specifically in Pachytene.",
      },
    ],
    cheatSheet: {
      formulas: [
        { label: "S-Phase Ploidy Rule", tex: "(2n,\\,2C) \\xrightarrow{\\text{S}} (2n,\\,4C)", note: "DNA doubles, count unchanged" },
      ],
      quickTable: {
        headers: ["Substage", "Key Event", "NCERT Keyword"],
        rows: [
          ["Zygotene", "Homologous pairing", "Synaptonemal complex"],
          ["Pachytene", "Genetic exchange", "Crossing over / recombinase"],
          ["Diplotene", "X-shaped structures", "Chiasmata"],
          ["Diakinesis", "Spindle assembly starts", "Terminalisation"],
        ],
      },
    },
    ncertRef: {
      bookTitle: "NCERT Class 11 Biology",
      chapterLabel: "Chapter: Cell Cycle and Cell Division",
      officialUrl: "https://ncert.nic.in/textbook.php",
      focusPoints: [
        "Quiescent stage (G₀) characteristics",
        "Exact events distinguishing Metaphase I from Metaphase",
        "Significance of meiosis in generating genetic variation",
      ],
    },
  },
];

// Validate all static chapters with Zod at module load
export const CHAPTER_CONTENT_LIST: ChapterContent[] = RAW_CHAPTERS.map((c) =>
  ChapterContentSchema.parse(c)
);

export function getChapterContent(subject: string, slug: string): ChapterContent | undefined {
  return CHAPTER_CONTENT_LIST.find((c) => c.subject === subject && c.slug === slug);
}