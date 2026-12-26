import { CONTENT_CHAPTERS_RAW } from "./content-registry";
import { ChapterContentSchema, type ChapterContent } from "@/types/content";

const RAW_CHAPTERS: ChapterContent[] = [
  // ===================== PHYSICS (4) =====================
  {
    slug: "electrostatics",
    subject: "physics",
    title: "Electrostatics & Capacitance",
    classLevel: 12,
    isHighYield: true,
    shortNotes: [
      {
        heading: "Coulomb's Law & Superposition",
        body: "The electrostatic force between two point charges acts along the line joining them and follows the inverse-square law. When multiple charges act on one charge, the net force is the vector sum of individual forces.",
        keyPoint: "In a medium of dielectric constant $K$, the force reduces to $F_{\\text{med}} = F_0 / K$.",
      },
      {
        heading: "Gauss's Law & Conducting Shells",
        body: "Net electric flux through any closed Gaussian surface depends solely on the enclosed charge $q_{\\text{enc}}$. Inside a hollow conducting shell of radius $R$, electric field is zero while potential equals the surface potential.",
        keyPoint: "Remember: $E = 0$ inside a shell, yet $V = kQ/R$ (constant, non-zero).",
      },
      {
        heading: "Dielectrics in Capacitors",
        body: "Inserting a dielectric slab of constant $K$ increases capacitance by $K$ times. Always check whether the battery stays connected ($V$ constant) or is disconnected ($Q$ constant).",
        keyPoint: "Battery disconnected: $Q$ same, $V \\rightarrow V/K$, $U \\rightarrow U/K$.",
      },
    ],
    cheatSheet: {
      formulas: [
        { label: "Coulomb Force", tex: "F = \\frac{1}{4\\pi\\varepsilon_0}\\frac{|q_1 q_2|}{r^2}", note: "k = 9e9 N·m²/C²" },
        { label: "Gauss's Law", tex: "\\Phi_E = \\oint \\vec{E}\\cdot d\\vec{A} = \\frac{q_{\\text{enc}}}{\\varepsilon_0}", note: "Closed surface only" },
        { label: "Parallel Plate Capacitor", tex: "C = \\frac{K\\varepsilon_0 A}{d}", note: "Full slab insertion" },
        { label: "Stored Energy", tex: "U = \\frac{1}{2}CV^2 = \\frac{Q^2}{2C}", note: "Use Q²/2C if isolated" },
      ],
      quickTable: {
        headers: ["Geometry", "Inside (r < R)", "Outside (r > R)"],
        rows: [
          ["Hollow conducting shell", "E = 0", "E = kQ / r²"],
          ["Solid non-conducting sphere", "E = kQr / R³", "E = kQ / r²"],
          ["Infinite thin sheet", "-", "E = σ / (2ε₀)"],
        ],
      },
    },
    ncertRef: {
      bookTitle: "NCERT Class 12 Physics - Part I",
      chapterLabel: "Chapters 1 & 2 (Electric Charges, Potential & Capacitance)",
      officialUrl: "https://ncert.nic.in/textbook.php",
      focusPoints: [
        "Electric field line properties and dipole torque graphs",
        "Work done in moving a charge on an equipotential surface",
        "Energy loss when two charged capacitors are joined in parallel",
      ],
    },
  },
  {
    slug: "current-electricity",
    subject: "physics",
    title: "Current Electricity",
    classLevel: 12,
    isHighYield: true,
    shortNotes: [
      {
        heading: "Drift Velocity & Resistance Stretching",
        body: "Free electrons drift opposite to the applied electric field with average drift velocity $v_d$. Stretching a wire of fixed volume scales its resistance with the square of length.",
        keyPoint: "If a wire is stretched to $n$ times its length, $R' = n^2 R$ while resistivity $\\rho$ is unchanged.",
      },
      {
        heading: "Kirchhoff's Laws & Wheatstone Bridge",
        body: "KCL expresses conservation of charge at a junction; KVL expresses conservation of energy around a closed loop. A balanced Wheatstone bridge carries zero current in the central arm.",
        keyPoint: "Balanced condition: $P/Q = R/S$ lets you drop the middle resistor.",
      },
      {
        heading: "Cells & Maximum Power",
        body: "A real cell has internal resistance $r$ in series with emf $E$. Terminal voltage drops to $V = E - Ir$ during discharging and rises to $V = E + Ir$ during charging.",
        keyPoint: "Maximum power transfer occurs when load resistance $R = r$: $P_{\\max} = E^2 / (4r)$.",
      },
    ],
    cheatSheet: {
      formulas: [
        { label: "Current & Drift Velocity", tex: "I = n e A v_d", note: "n = free electron density" },
        { label: "Stretching Relation", tex: "R \\propto l^2 \\propto \\frac{1}{r^4}", note: "Constant volume" },
        { label: "Max Power Transfer", tex: "P_{\\max} = \\frac{E^2}{4r}", note: "At R = r" },
        { label: "Temperature Dependence", tex: "R_T = R_0[1 + \\alpha(T - T_0)]", note: "α > 0 metals" },
      ],
    },
    ncertRef: {
      bookTitle: "NCERT Class 12 Physics - Part I",
      chapterLabel: "Chapter 3 (Current Electricity)",
      officialUrl: "https://ncert.nic.in/textbook.php",
      focusPoints: [
        "Mobility and resistivity vs temperature graphs (Cu, Nichrome, Si)",
        "Cells in series and parallel equivalent emf formulas",
        "Meter bridge balancing numericals",
      ],
    },
  },
  {
    slug: "ray-wave-optics",
    subject: "physics",
    title: "Ray & Wave Optics",
    classLevel: 12,
    isHighYield: true,
    shortNotes: [
      {
        heading: "Total Internal Reflection & Lenses",
        body: "TIR happens only when light goes from a denser to a rarer medium at incidence angle $i > C$. Immersing a glass lens in water increases its focal length significantly.",
        keyPoint: "For a glass lens ($n = 1.5$) in water ($n = 1.33$), focal length becomes roughly $4f$.",
      },
      {
        heading: "Young's Double-Slit Interference (YDSE)",
        body: "Two coherent monochromatic slits produce equally spaced fringes. Submerging the whole setup in a liquid of refractive index $n$ compresses the fringe width.",
        keyPoint: "In a medium of index $n$, $\\beta' = \\beta / n$ because $\\lambda' = \\lambda / n$.",
      },
    ],
    cheatSheet: {
      formulas: [
        { label: "Critical Angle", tex: "\\sin C = \\frac{n_{\\text{rarer}}}{n_{\\text{denser}}}", note: "Denser to rarer" },
        { label: "Lens Maker's Formula", tex: "\\frac{1}{f} = \\left(\\frac{n_2}{n_1} - 1\\right)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)", note: "Thin lens" },
        { label: "YDSE Fringe Width", tex: "\\beta = \\frac{\\lambda D}{d}", note: "Angular width θ = λ/d" },
        { label: "Intensity Ratio", tex: "\\frac{I_{\\max}}{I_{\\min}} = \\left(\\frac{\\sqrt{I_1}+\\sqrt{I_2}}{\\sqrt{I_1}-\\sqrt{I_2}}\\right)^2", note: "Coherent waves" },
      ],
    },
    ncertRef: {
      bookTitle: "NCERT Class 12 Physics - Part II",
      chapterLabel: "Chapters 9 & 10 (Ray Optics & Wave Optics)",
      officialUrl: "https://ncert.nic.in/textbook.php",
      focusPoints: [
        "Prism minimum deviation condition (i = e, r1 = r2 = A/2)",
        "Compound microscope and astronomical telescope magnifying power",
        "Brewster's law and Malus's law polarization questions",
      ],
    },
  },
  {
    slug: "laws-of-motion",
    subject: "physics",
    title: "Laws of Motion",
    classLevel: 11,
    isHighYield: false,
    shortNotes: [
      {
        heading: "Newton's Second Law & Impulse",
        body: "Net external force equals the rate of change of linear momentum. Impulse equals the area under the force-time curve and equals total momentum change.",
        keyPoint: "$F = dp/dt$; for constant mass, $F = ma$.",
      },
      {
        heading: "Friction & Circular Banking",
        body: "Static friction is self-adjusting up to $f_s(\\max) = \\mu_s N$. Banking a road allows a safe turning speed even without friction.",
        keyPoint: "Ideal banking speed without friction: $v = \\sqrt{rg\\tan\\theta}$.",
      },
    ],
    cheatSheet: {
      formulas: [
        { label: "Impulse", tex: "J = F_{\\text{avg}}\\Delta t = \\Delta p", note: "Area under F-t curve" },
        { label: "Limiting Friction", tex: "f_{\\max} = \\mu_s N", note: "Typically μs > μk" },
        { label: "Banked Curve (no friction)", tex: "v = \\sqrt{rg\\tan\\theta}", note: "Angle θ with horizontal" },
      ],
    },
    ncertRef: {
      bookTitle: "NCERT Class 11 Physics - Part I",
      chapterLabel: "Chapter 5 (Laws of Motion)",
      officialUrl: "https://ncert.nic.in/textbook.php",
      focusPoints: [
        "Free-body diagrams for connected blocks and pulleys",
        "Apparent weight inside accelerating or decelerating lifts",
        "Recoil velocity from momentum conservation",
      ],
    },
  },

  // ===================== CHEMISTRY (6) =====================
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
        body: "At constant pressure, heat change equals enthalpy change $\\Delta H$. Relate it to internal energy using only gaseous moles $\\Delta n_g$.",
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
        { label: "First Law (IUPAC)", tex: "\\Delta U = q + w", note: "w = -Pext ΔV" },
        { label: "Enthalpy Relation", tex: "\\Delta H = \\Delta U + \\Delta n_g RT", note: "Gaseous moles only" },
        { label: "Gibbs Criterion", tex: "\\Delta G = \\Delta H - T\\Delta S", note: "Spontaneous if ΔG < 0" },
        { label: "Equilibrium Link", tex: "\\Delta G^\\circ = -2.303 RT \\log_{10} K", note: "Standard state" },
      ],
    },
    ncertRef: {
      bookTitle: "NCERT Class 11 Chemistry - Part I",
      chapterLabel: "Unit: Thermodynamics",
      officialUrl: "https://ncert.nic.in/textbook.php",
      focusPoints: [
        "Extensive vs intensive properties list",
        "Hess's law enthalpy cycle numericals",
        "Sign table for ΔH, ΔS, and ΔG across temperatures",
      ],
    },
  },
  {
    slug: "equilibrium",
    subject: "chemistry",
    branch: "Physical",
    title: "Chemical & Ionic Equilibrium",
    classLevel: 11,
    isHighYield: true,
    shortNotes: [
      {
        heading: "Kp vs Kc & Le Chatelier's Principle",
        body: "Equilibrium constants depend solely on temperature. Adding a catalyst speeds up both forward and reverse rates equally without shifting equilibrium.",
        keyPoint: "$K_p = K_c (RT)^{\\Delta n_g}$; pure solids and liquids are omitted from $K$.",
      },
      {
        heading: "Buffers & Solubility Product",
        body: "Acidic buffers combine a weak acid with its salt of a strong base. Precipitation begins when ionic product $Q_{sp}$ exceeds $K_{sp}$.",
        keyPoint: "Maximum buffer capacity occurs when $\\text{pH} = \\text{p}K_a$.",
      },
    ],
    cheatSheet: {
      formulas: [
        { label: "Kp - Kc Relation", tex: "K_p = K_c(RT)^{\\Delta n_g}", note: "Gas moles only" },
        { label: "Henderson-Hasselbalch", tex: "\\text{pH} = \\text{p}K_a + \\log_{10}\\frac{[\\text{Salt}]}{[\\text{Acid}]}", note: "Acidic buffer" },
        { label: "AB2 Salt Ksp", tex: "K_{sp} = 4s^3", note: "e.g., CaF2, Mg(OH)2" },
      ],
    },
    ncertRef: {
      bookTitle: "NCERT Class 11 Chemistry - Part I",
      chapterLabel: "Unit: Equilibrium",
      officialUrl: "https://ncert.nic.in/textbook.php",
      focusPoints: [
        "Reaction quotient Q vs K prediction of direction",
        "Common ion effect on weak electrolytes",
        "pH of salt hydrolysis (weak acid + weak base)",
      ],
    },
  },
  {
    slug: "goc",
    subject: "chemistry",
    branch: "Organic",
    title: "General Organic Chemistry (GOC)",
    classLevel: 11,
    isHighYield: true,
    shortNotes: [
      {
        heading: "Electronic Effects Hierarchy",
        body: "Mesomeric/resonance ($M/R$) and hyperconjugation generally outweigh inductive ($I$) effects, except for halogens where $-I$ dominates $+M$ in directing reactivity.",
        keyPoint: "Carbocation stability: $3^\\circ > 2^\\circ > 1^\\circ > \\text{CH}_3^+$ (stabilized by $+I$ & hyperconjugation).",
      },
      {
        heading: "Aromaticity (Huckel's Rule)",
        body: "A compound is aromatic if it is cyclic, planar, completely conjugated, and contains $(4n + 2)\\pi$ electrons ($2, 6, 10, \\dots$).",
        keyPoint: "Anti-aromatic systems have $4n\\pi$ electrons and are extremely unstable.",
      },
    ],
    cheatSheet: {
      formulas: [
        { label: "Huckel's Rule", tex: "\\pi\\text{ electrons} = 4n + 2", note: "n = 0, 1, 2, ... (aromatic)" },
        { label: "Acidity Order Link", tex: "K_a \\uparrow \\implies \\text{p}K_a \\downarrow", note: "EWG increases acidity" },
      ],
      quickTable: {
        headers: ["Intermediate", "Hybridization", "Stability Order"],
        rows: [
          ["Carbocation", "sp² (planar)", "3° > 2° > 1° > CH3+"],
          ["Carbanion", "sp³ (pyramidal)", "CH3- > 1° > 2° > 3°"],
          ["Free Radical", "sp² (approx)", "3° > 2° > 1° > CH3·"],
        ],
      },
    },
    ncertRef: {
      bookTitle: "NCERT Class 11 Chemistry - Part II",
      chapterLabel: "Organic Chemistry: Some Basic Principles & Techniques",
      officialUrl: "https://ncert.nic.in/textbook.php",
      focusPoints: [
        "Resonance structures and canonical stability rules",
        "Electrophiles vs nucleophiles classification",
        "Lassaigne's test for N, S, and halogens",
      ],
    },
  },
  {
    slug: "hydrocarbons",
    subject: "chemistry",
    branch: "Organic",
    title: "Hydrocarbons",
    classLevel: 11,
    isHighYield: false,
    shortNotes: [
      {
        heading: "Markovnikov vs Anti-Markovnikov",
        body: "Electrophilic addition of $\\text{HBr}$ to unsymmetrical alkenes places $\\text{Br}$ at the more substituted carbon (via more stable carbocation). Peroxides reverse this strictly for $\\text{HBr}$.",
        keyPoint: "Peroxide (Kharasch) effect works ONLY with $\\text{HBr}$, not $\\text{HCl}$ or $\\text{HI}$.",
      },
      {
        heading: "Ozonolysis & Aromatic Substitution",
        body: "Reductive ozonolysis ($\text{O}_3 / \\text{Zn-H}_2\\text{O}$) cleaves double bonds cleanly into aldehydes or ketones, helping identify unknown alkene structures.",
        keyPoint: "Meta-directing deactivators: $-\\text{NO}_2, -\\text{CN}, -\\text{CHO}, -\\text{COOH}$.",
      },
    ],
    cheatSheet: {
      formulas: [
        { label: "Wurtz Coupling", tex: "2R\\text{-}X + 2\\text{Na} \\xrightarrow{\\text{dry ether}} R\\text{-}R + 2\\text{Na}X", note: "Best for symmetrical alkanes" },
      ],
    },
    ncertRef: {
      bookTitle: "NCERT Class 11 Chemistry - Part II",
      chapterLabel: "Unit: Hydrocarbons",
      officialUrl: "https://ncert.nic.in/textbook.php",
      focusPoints: [
        "Sawhorse and Newman conformational stability of ethane",
        "Lindlar's catalyst (cis-alkene) vs Na/liq NH3 (trans-alkene)",
        "Friedel-Crafts alkylation/acylation limitations",
      ],
    },
  },
  {
    slug: "chemical-bonding",
    subject: "chemistry",
    branch: "Inorganic",
    title: "Chemical Bonding & Structure",
    classLevel: 11,
    isHighYield: true,
    shortNotes: [
      {
        heading: "VSEPR & Hybridization",
        body: "Electron-pair repulsion follows: $\\text{lp-lp} > \\text{lp-bp} > \\text{bp-bp}$. Compute steric number $H$ to get hybridization and shape fast.",
        keyPoint: "$\\text{SF}_4$ is see-saw, $\\text{ClF}_3$ is T-shaped, and $\\text{XeF}_2$ is linear (all $sp^3d$).",
      },
      {
        heading: "Molecular Orbital Theory (MOT)",
        body: "Bond order predicts stability and bond length. For $\\le 14$ electrons, $s$-$p$ mixing places $\\pi_{2p}$ below $\\sigma_{2p_z}$.",
        keyPoint: "$\\text{CO}, \\text{N}_2, \\text{CN}^-, \\text{NO}^+$ all have 14 electrons and bond order $3.0$.",
      },
    ],
    cheatSheet: {
      formulas: [
        { label: "Steric Number", tex: "H = \\frac{1}{2}(V + M - C + A)", note: "V=valence, M=monovalent" },
        { label: "Bond Order (MOT)", tex: "\\text{BO} = \\frac{1}{2}(N_b - N_a)", note: "Higher BO = shorter bond" },
      ],
      quickTable: {
        headers: ["Steric No.", "Hybridization", "Example with Lone Pair"],
        rows: [
          ["4", "sp³", "NH3 (pyramidal), H2O (bent)"],
          ["5", "sp³d", "SF4 (see-saw), ClF3 (T-shaped)"],
          ["6", "sp³d²", "XeF4 (square planar)"],
        ],
      },
    },
    ncertRef: {
      bookTitle: "NCERT Class 11 Chemistry - Part I",
      chapterLabel: "Unit: Chemical Bonding & Molecular Structure",
      officialUrl: "https://ncert.nic.in/textbook.php",
      focusPoints: [
        "Dipole moment exceptions (NH3 > NF3)",
        "Paramagnetism of O2 and B2 from MOT",
        "Intramolecular vs intermolecular hydrogen bonding",
      ],
    },
  },
  {
    slug: "coordination-compounds",
    subject: "chemistry",
    branch: "Inorganic",
    title: "Coordination Compounds",
    classLevel: 12,
    isHighYield: true,
    shortNotes: [
      {
        heading: "Crystal Field Theory (CFT)",
        body: "In octahedral fields, $d$-orbitals split into lower $t_{2g}$ and higher $e_g$ sets separated by $\\Delta_o$. Strong-field ligands force pairing (low-spin complexes).",
        keyPoint: "Spectrochemical endpoints: Weak $\\text{I}^- < \\text{Cl}^- < \\text{F}^- < \\text{H}_2\\text{O} < \\text{NH}_3 < \\text{en} < \\text{CN}^- < \\text{CO}$ Strong.",
      },
      {
        heading: "Magnetic Moment & Isomerism",
        body: "Spin-only magnetic moment depends directly on the count of unpaired electrons $n$. Bidentate symmetrical ligands like `en` enable optical isomerism in $cis$-complexes.",
        keyPoint: "$\\mu = \\sqrt{n(n+2)}\\text{ BM}$ (e.g., $n=3 \\rightarrow 3.87\\text{ BM}$).",
      },
    ],
    cheatSheet: {
      formulas: [
        { label: "Spin-Only Moment", tex: "\\mu = \\sqrt{n(n+2)}\\text{ BM}", note: "n = unpaired e-" },
        { label: "Tetrahedral Splitting", tex: "\\Delta_t \\approx \\frac{4}{9}\\Delta_o", note: "Usually high-spin" },
      ],
    },
    ncertRef: {
      bookTitle: "NCERT Class 12 Chemistry - Part I",
      chapterLabel: "Unit: Coordination Compounds",
      officialUrl: "https://ncert.nic.in/textbook.php",
      focusPoints: [
        "IUPAC nomenclature of cationic and anionic complexes",
        "VBT geometry of [Ni(CN)4]²⁻ (square planar) vs [NiCl4]²⁻ (tetrahedral)",
        "Synergic bonding in metal carbonyls",
      ],
    },
  },

  // ===================== BIOLOGY (4) =====================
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
        body: "Interphase covers over 95% of cell cycle duration ($G_1$, $S$, $G_2$). During S-phase, DNA doubles from $2C$ to $4C$, while chromosome number ($2n$) stays unchanged.",
        keyPoint: "Classic NEET rule: $(2n, 2C) \\rightarrow (2n, 4C)$ after S-phase.",
      },
      {
        heading: "Meiosis I Prophase Substages",
        body: "Order: Leptotene (compaction), Zygotene (synapsis), Pachytene (crossing over via recombinase), Diplotene (chiasmata visible), Diakinesis (terminalisation).",
        keyPoint: "Crossing over takes place strictly in Pachytene.",
      },
    ],
    cheatSheet: {
      formulas: [
        { label: "S-Phase Tracking", tex: "(2n,\\,2C) \\xrightarrow{\\text{S}} (2n,\\,4C)", note: "DNA doubles; ploidy same" },
      ],
      quickTable: {
        headers: ["Substage", "Key Event", "NCERT Keyword"],
        rows: [
          ["Zygotene", "Homologous pairing", "Synaptonemal complex"],
          ["Pachytene", "Genetic exchange", "Recombinase"],
          ["Diplotene", "X-shaped structures", "Chiasmata"],
          ["Diakinesis", "Spindle prep", "Terminalisation"],
        ],
      },
    },
    ncertRef: {
      bookTitle: "NCERT Class 11 Biology",
      chapterLabel: "Chapter: Cell Cycle and Cell Division",
      officialUrl: "https://ncert.nic.in/textbook.php",
      focusPoints: [
        "Quiescent stage (G0) metabolic activity",
        "Centromere splitting timing (Anaphase II vs Anaphase I)",
        "Significance of meiosis for evolution",
      ],
    },
  },
  {
    slug: "molecular-inheritance",
    subject: "biology",
    branch: "Botany",
    title: "Molecular Basis of Inheritance",
    classLevel: 12,
    isHighYield: true,
    shortNotes: [
      {
        heading: "DNA Replication & Genetic Code",
        body: "DNA polymerase synthesizes strictly in the $5' \\rightarrow 3'$ direction. The genetic code is triplet, universal (nearly), degenerate, and comma-less.",
        keyPoint: "Stop codons: UAA, UAG, UGA. Start codon: AUG (codes for Methionine).",
      },
      {
        heading: "Lac Operon Regulation",
        body: "In E. coli, lactose acts as the inducer binding the repressor protein made by the $i$-gene, enabling transcription of $z$ ($\\beta$-galactosidase), $y$ (permease), and $a$ (transacetylase).",
        keyPoint: "The $i$-gene stands for inhibitor (not inducer) and expresses constitutively.",
      },
    ],
    cheatSheet: {
      formulas: [
        { label: "Chargaff's Rule (dsDNA)", tex: "A = T,\\quad G = C", note: "Purines = Pyrimidines" },
      ],
    },
    ncertRef: {
      bookTitle: "NCERT Class 12 Biology",
      chapterLabel: "Chapter: Molecular Basis of Inheritance",
      officialUrl: "https://ncert.nic.in/textbook.php",
      focusPoints: [
        "Hershey-Chase experiment labeling (32P DNA vs 35S protein)",
        "Post-transcriptional capping, tailing, and splicing in eukaryotes",
        "VNTR basis of DNA fingerprinting",
      ],
    },
  },
  {
    slug: "breathing-exchange",
    subject: "biology",
    branch: "Zoology",
    title: "Breathing & Exchange of Gases",
    classLevel: 11,
    isHighYield: true,
    shortNotes: [
      {
        heading: "Lung Capacities & Spirometry",
        body: "Capacities are sums of two or more lung volumes. Residual volume (RV ~1100-1200 mL) cannot be measured with a simple spirometer.",
        keyPoint: "Vital Capacity $\\text{VC} = \\text{ERV} + \\text{TV} + \\text{IRV}$.",
      },
      {
        heading: "Oxygen-Haemoglobin Dissociation Curve",
        body: "The curve is sigmoid. High $\\text{pCO}_2$, high $\\text{H}^+$ (low pH), and high temperature shift the curve right (Bohr effect), promoting $\\text{O}_2$ unloading at tissues.",
        keyPoint: "About 70% of $\\text{CO}_2$ is transported as bicarbonate ions ($\\text{HCO}_3^-$).",
      },
    ],
    cheatSheet: {
      formulas: [
        { label: "Vital Capacity", tex: "\\text{VC} = \\text{ERV} + \\text{TV} + \\text{IRV}", note: "Max exhale after forced inhale" },
        { label: "FRC", tex: "\\text{FRC} = \\text{ERV} + \\text{RV}", note: "After normal exhale" },
      ],
    },
    ncertRef: {
      bookTitle: "NCERT Class 11 Biology",
      chapterLabel: "Chapter: Breathing and Exchange of Gases",
      officialUrl: "https://ncert.nic.in/textbook.php",
      focusPoints: [
        "Partial pressure table (pO2 and pCO2 in alveoli, blood, tissues)",
        "Pneumotaxic centre in pons vs rhythm centre in medulla",
        "Asthma vs emphysema vs occupational disorders",
      ],
    },
  },
  {
    slug: "body-fluids",
    subject: "biology",
    branch: "Zoology",
    title: "Body Fluids & Circulation",
    classLevel: 11,
    isHighYield: true,
    shortNotes: [
      {
        heading: "Cardiac Cycle & Output",
        body: "At 72 beats/min, one cardiac cycle lasts 0.8 s. Each ventricle pumps roughly 70 mL blood per beat (stroke volume).",
        keyPoint: "Cardiac output = Stroke Volume × Heart Rate $\\approx 5\\text{ L/min}$.",
      },
      {
        heading: "Standard ECG Waves",
        body: "P-wave represents atrial depolarization, QRS complex represents ventricular depolarization, and T-wave represents ventricular repolarization.",
        keyPoint: "Counting QRS complexes over a fixed interval gives the heart rate.",
      },
    ],
    cheatSheet: {
      formulas: [
        { label: "Cardiac Output", tex: "\\text{CO} = \\text{SV} \\times \\text{HR}", note: "70 mL × 72 ≈ 5040 mL/min" },
      ],
    },
    ncertRef: {
      bookTitle: "NCERT Class 11 Biology",
      chapterLabel: "Chapter: Body Fluids and Circulation",
      officialUrl: "https://ncert.nic.in/textbook.php",
      focusPoints: [
        "ABO blood group compatibility and Rh incompatibility",
        "SA node pacemaker firing rate (~70-75/min)",
        "First heart sound (lub) vs second (dub) valve closures",
      ],
    },
  },
];

const CONTENT_CHAPTER_KEYS = new Set(
  CONTENT_CHAPTERS_RAW.map((c) => {
    const item = c as { subject?: string; slug?: string };
    return `${item.subject}/${item.slug}`;
  })
);

export const CHAPTER_CONTENT_LIST: ChapterContent[] = [
  ...CONTENT_CHAPTERS_RAW,
  ...RAW_CHAPTERS.filter((c) => !CONTENT_CHAPTER_KEYS.has(`${c.subject}/${c.slug}`)),
].map((c) =>
  ChapterContentSchema.parse(c)
);

export function getChapterContent(subject: string, slug: string): ChapterContent | undefined {
  return CHAPTER_CONTENT_LIST.find((c) => c.subject === subject && c.slug === slug);
}