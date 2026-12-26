export type SubjectId = "physics" | "chemistry" | "biology";

export interface ChapterItem {
  slug: string;
  title: string;
  classLevel: 11 | 12;
  branch?: string;
  isHighYield: boolean;
  questionCount: number;
  description?: string;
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
    description: "Complete Class 11 and Class 12 NEET syllabus units.",
    colorVar: "var(--physics)",
    chapters: [
      { slug: "physics-and-measurement", title: "Physics and Measurement", classLevel: 11, isHighYield: true, questionCount: 20 },
      { slug: "kinematics", title: "Kinematics", classLevel: 11, isHighYield: true, questionCount: 24 },
      { slug: "laws-of-motion", title: "Laws of Motion", classLevel: 11, isHighYield: false, questionCount: 24 },
      { slug: "work-energy-and-power", title: "Work, Energy and Power", classLevel: 11, isHighYield: true, questionCount: 20 },
      { slug: "rotational-motion", title: "Rotational Motion", classLevel: 11, isHighYield: true, questionCount: 20 },
      { slug: "gravitation", title: "Gravitation", classLevel: 11, isHighYield: true, questionCount: 20 },
      { slug: "properties-of-solids-and-liquids", title: "Properties of Solids and Liquids", classLevel: 11, isHighYield: false, questionCount: 20 },
      { slug: "physics-thermodynamics", title: "Thermodynamics", classLevel: 11, isHighYield: true, questionCount: 20 },
      { slug: "kinetic-theory-of-gases", title: "Kinetic Theory of Gases", classLevel: 11, isHighYield: false, questionCount: 18 },
      { slug: "oscillations-and-waves", title: "Oscillations and Waves", classLevel: 11, isHighYield: true, questionCount: 24 },
      { slug: "electrostatics", title: "Electrostatics", classLevel: 12, isHighYield: true, questionCount: 30 },
      { slug: "current-electricity", title: "Current Electricity", classLevel: 12, isHighYield: true, questionCount: 30 },
      { slug: "magnetic-effects-and-magnetism", title: "Magnetic Effects of Current and Magnetism", classLevel: 12, isHighYield: true, questionCount: 30 },
      { slug: "emi-and-ac", title: "Electromagnetic Induction and Alternating Currents", classLevel: 12, isHighYield: true, questionCount: 30 },
      { slug: "electromagnetic-waves", title: "Electromagnetic Waves", classLevel: 12, isHighYield: false, questionCount: 18 },
      { slug: "ray-wave-optics", title: "Optics", classLevel: 12, isHighYield: true, questionCount: 30 },
      { slug: "dual-nature-of-matter", title: "Dual Nature of Matter and Radiation", classLevel: 12, isHighYield: true, questionCount: 30 },
      { slug: "atoms-and-nuclei", title: "Atoms and Nuclei", classLevel: 12, isHighYield: true, questionCount: 30 },
      { slug: "electronic-devices", title: "Electronic Devices", classLevel: 12, isHighYield: true, questionCount: 30 },
    ],
  },
  {
    id: "chemistry",
    name: "Chemistry",
    description: "Organized into Physical, Inorganic, and Organic divisions.",
    colorVar: "var(--chemistry)",
    branches: ["Physical", "Inorganic", "Organic"],
    chapters: [
      { slug: "basic-concepts-chemistry", title: "Some Basic Concepts in Chemistry", classLevel: 11, branch: "Physical", isHighYield: true, questionCount: 0 },
      { slug: "atomic-structure", title: "Atomic Structure", classLevel: 11, branch: "Physical", isHighYield: true, questionCount: 0 },
      { slug: "thermodynamics", title: "Chemical Thermodynamics", classLevel: 11, branch: "Physical", isHighYield: true, questionCount: 2 },
      { slug: "solutions", title: "Solutions", classLevel: 12, branch: "Physical", isHighYield: true, questionCount: 0 },
      { slug: "equilibrium", title: "Equilibrium", classLevel: 11, branch: "Physical", isHighYield: true, questionCount: 2 },
      { slug: "redox-and-electrochemistry", title: "Redox Reactions and Electrochemistry", classLevel: 12, branch: "Physical", isHighYield: true, questionCount: 0 },
      { slug: "chemical-kinetics", title: "Chemical Kinetics", classLevel: 12, branch: "Physical", isHighYield: true, questionCount: 0 },
      { slug: "periodicity-in-properties", title: "Classification of Elements and Periodicity in Properties", classLevel: 11, branch: "Inorganic", isHighYield: true, questionCount: 0 },
      { slug: "chemical-bonding", title: "Chemical Bonding and Molecular Structure", classLevel: 11, branch: "Inorganic", isHighYield: true, questionCount: 2 },
      { slug: "p-block-elements", title: "p-Block Elements", classLevel: 12, branch: "Inorganic", isHighYield: true, questionCount: 0 },
      { slug: "d-and-f-block-elements", title: "d- and f-Block Elements", classLevel: 12, branch: "Inorganic", isHighYield: true, questionCount: 0 },
      { slug: "coordination-compounds", title: "Coordination Compounds", classLevel: 12, branch: "Inorganic", isHighYield: true, questionCount: 2 },
      { slug: "purification-organic", title: "Purification and Characterisation of Organic Compounds", classLevel: 11, branch: "Organic", isHighYield: false, questionCount: 0 },
      { slug: "goc", title: "Some Basic Principles of Organic Chemistry", classLevel: 11, branch: "Organic", isHighYield: true, questionCount: 2 },
      { slug: "hydrocarbons", title: "Hydrocarbons", classLevel: 11, branch: "Organic", isHighYield: false, questionCount: 2 },
      { slug: "halogens-oxygen-nitrogen", title: "Organic Compounds Containing Halogens, Oxygen and Nitrogen", classLevel: 12, branch: "Organic", isHighYield: true, questionCount: 0 },
      { slug: "biomolecules", title: "Biomolecules", classLevel: 12, branch: "Organic", isHighYield: true, questionCount: 0 },
    ],
  },
  {
    id: "biology",
    name: "Biology",
    description: "All 32 individual NCERT chapters — Class 11 (Ch 1–19) and Class 12 (Ch 1–13).",
    colorVar: "var(--biology)",
    branches: ["Class 11", "Class 12"],
    chapters: [
      // Class 11: Ch 1 to 19
      { slug: "the-living-world", title: "Ch 1: The Living World", classLevel: 11, branch: "Class 11", isHighYield: false, questionCount: 0, description: "Biodiversity, taxonomy, binomial nomenclature, taxonomical hierarchy." },
      { slug: "biological-classification", title: "Ch 2: Biological Classification", classLevel: 11, branch: "Class 11", isHighYield: true, questionCount: 0, description: "Five kingdoms, Monera, Protista, Fungi, viruses, viroids, lichens." },
      { slug: "plant-kingdom", title: "Ch 3: Plant Kingdom", classLevel: 11, branch: "Class 11", isHighYield: true, questionCount: 0, description: "Algae, Bryophytes, Pteridophytes, Gymnosperms." },
      { slug: "animal-kingdom", title: "Ch 4: Animal Kingdom", classLevel: 11, branch: "Class 11", isHighYield: true, questionCount: 0, description: "Basis of classification, non-chordates to chordates." },
      { slug: "morphology-of-flowering-plants", title: "Ch 5: Morphology of Flowering Plants", classLevel: 11, branch: "Class 11", isHighYield: true, questionCount: 0, description: "Root, stem, leaf, inflorescence, flower, fruit, seed, plant families." },
      { slug: "anatomy-of-flowering-plants", title: "Ch 6: Anatomy of Flowering Plants", classLevel: 11, branch: "Class 11", isHighYield: false, questionCount: 0, description: "Tissue systems, anatomy of dicot and monocot root, stem, and leaf." },
      { slug: "structural-organisation-in-animals", title: "Ch 7: Structural Organisation in Animals", classLevel: 11, branch: "Class 11", isHighYield: false, questionCount: 0, description: "Animal tissues, morphology and anatomy of frog." },
      { slug: "cell-the-unit-of-life", title: "Ch 8: Cell: The Unit of Life", classLevel: 11, branch: "Class 11", isHighYield: true, questionCount: 0, description: "Cell theory, prokaryotic and eukaryotic cells, organelles, endomembrane system." },
      { slug: "bio-biomolecules", title: "Ch 9: Biomolecules", classLevel: 11, branch: "Class 11", isHighYield: true, questionCount: 0, description: "Proteins, carbohydrates, lipids, nucleic acids, enzymes." },
      { slug: "cell-cycle", title: "Ch 10: Cell Cycle and Cell Division", classLevel: 11, branch: "Class 11", isHighYield: true, questionCount: 2, description: "Interphase, mitosis, meiosis I & II, significance of cell division." },
      { slug: "photosynthesis-in-higher-plants", title: "Ch 11: Photosynthesis in Higher Plants", classLevel: 11, branch: "Class 11", isHighYield: true, questionCount: 0, description: "Pigments, light reactions, chemiosmosis, C3/C4 pathways, photorespiration." },
      { slug: "respiration-in-plants", title: "Ch 12: Respiration in Plants", classLevel: 11, branch: "Class 11", isHighYield: true, questionCount: 0, description: "Glycolysis, fermentation, TCA cycle, ETS, ATP yield, RQ." },
      { slug: "plant-growth-and-development", title: "Ch 13: Plant Growth and Development", classLevel: 11, branch: "Class 11", isHighYield: true, questionCount: 0, description: "Growth curves, differentiation, auxins, gibberellins, cytokinins, ethylene, ABA." },
      { slug: "breathing-exchange", title: "Ch 14: Breathing and Exchange of Gases", classLevel: 11, branch: "Class 11", isHighYield: true, questionCount: 2, description: "Respiratory mechanism, lung volumes, gas transport, O2 dissociation curve." },
      { slug: "body-fluids", title: "Ch 15: Body Fluids and Circulation", classLevel: 11, branch: "Class 11", isHighYield: true, questionCount: 2, description: "Blood groups, cardiac cycle, cardiac output, ECG, double circulation." },
      { slug: "excretory-products", title: "Ch 16: Excretory Products and Their Elimination", classLevel: 11, branch: "Class 11", isHighYield: true, questionCount: 0, description: "Nephron, urine formation, counter-current mechanism, RAAS, disorders." },
      { slug: "locomotion-and-movement", title: "Ch 17: Locomotion and Movement", classLevel: 11, branch: "Class 11", isHighYield: true, questionCount: 0, description: "Muscle contraction, sliding filament theory, skeletal system, joints." },
      { slug: "neural-control-and-coordination", title: "Ch 18: Neural Control and Coordination", classLevel: 11, branch: "Class 11", isHighYield: true, questionCount: 0, description: "Neuron, nerve impulse conduction, synapse, CNS overview." },
      { slug: "chemical-coordination", title: "Ch 19: Chemical Coordination and Integration", classLevel: 11, branch: "Class 11", isHighYield: true, questionCount: 0, description: "Endocrine glands, hormones, mechanism of hormone action, disorders." },

      // Class 12: Ch 1 to 13
      { slug: "sexual-reproduction-flowering-plants", title: "Ch 1: Sexual Reproduction in Flowering Plants", classLevel: 12, branch: "Class 12", isHighYield: true, questionCount: 0, description: "Gametophytes, pollination, double fertilization, embryo, seed, apomixis." },
      { slug: "human-reproduction", title: "Ch 2: Human Reproduction", classLevel: 12, branch: "Class 12", isHighYield: true, questionCount: 0, description: "Male/female systems, gametogenesis, menstrual cycle, fertilization, parturition." },
      { slug: "reproductive-health", title: "Ch 3: Reproductive Health", classLevel: 12, branch: "Class 12", isHighYield: false, questionCount: 0, description: "Contraception, MTP, STIs, infertility, IVF, ZIFT, GIFT." },
      { slug: "principles-of-inheritance", title: "Ch 4: Principles of Inheritance and Variation", classLevel: 12, branch: "Class 12", isHighYield: true, questionCount: 0, description: "Mendelian laws, linkage, recombination, pedigree, chromosomal disorders." },
      { slug: "molecular-inheritance", title: "Ch 5: Molecular Basis of Inheritance", classLevel: 12, branch: "Class 12", isHighYield: true, questionCount: 2, description: "DNA/RNA structure, replication, transcription, genetic code, lac operon, HGP." },
      { slug: "evolution", title: "Ch 6: Evolution", classLevel: 12, branch: "Class 12", isHighYield: true, questionCount: 0, description: "Origin of life, natural selection, Hardy-Weinberg principle, adaptive radiation." },
      { slug: "human-health-and-disease", title: "Ch 7: Human Health and Disease", classLevel: 12, branch: "Class 12", isHighYield: true, questionCount: 0, description: "Pathogens, malaria, typhoid, AIDS, cancer, immunity, vaccines, drug abuse." },
      { slug: "microbes-in-human-welfare", title: "Ch 8: Microbes in Human Welfare", classLevel: 12, branch: "Class 12", isHighYield: false, questionCount: 0, description: "Household/industrial products, sewage treatment, biogas, biocontrol, biofertilizers." },
      { slug: "biotechnology-principles", title: "Ch 9: Biotechnology: Principles and Processes", classLevel: 12, branch: "Class 12", isHighYield: true, questionCount: 0, description: "Restriction enzymes, cloning vectors, PCR, gel electrophoresis, bioreactors." },
      { slug: "biotechnology-applications", title: "Ch 10: Biotechnology and Its Applications", classLevel: 12, branch: "Class 12", isHighYield: true, questionCount: 0, description: "Bt crops, RNAi, human insulin, gene therapy, transgenic animals, biopiracy." },
      { slug: "organisms-and-populations", title: "Ch 11: Organisms and Populations", classLevel: 12, branch: "Class 12", isHighYield: true, questionCount: 0, description: "Population attributes, growth models, mutualism, competition, predation." },
      { slug: "ecosystem", title: "Ch 12: Ecosystem", classLevel: 12, branch: "Class 12", isHighYield: true, questionCount: 0, description: "Productivity, decomposition, energy flow, ecological pyramids." },
      { slug: "biodiversity-and-conservation", title: "Ch 13: Biodiversity and Conservation", classLevel: 12, branch: "Class 12", isHighYield: true, questionCount: 0, description: "Species-area relationship, hotspots, in-situ and ex-situ conservation." },
    ],
  },
];