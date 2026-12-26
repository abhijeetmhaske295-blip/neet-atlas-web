import emiChapter from "../../content/physics/emi-and-ac/chapter.json";
import emiQuestions from "../../content/physics/emi-and-ac/questions.json";
import magChapter from "../../content/physics/magnetic-effects-and-magnetism/chapter.json";
import magQuestions from "../../content/physics/magnetic-effects-and-magnetism/questions.json";
import electrostaticsChapter from "../../content/physics/electrostatics/chapter.json";
import electrostaticsQuestions from "../../content/physics/electrostatics/questions.json";
import currentElectricityChapter from "../../content/physics/current-electricity/chapter.json";
import currentElectricityQuestions from "../../content/physics/current-electricity/questions.json";
import opticsChapter from "../../content/physics/ray-wave-optics/chapter.json";
import opticsQuestions from "../../content/physics/ray-wave-optics/questions.json";
import dualNatureChapter from "../../content/physics/dual-nature-of-matter/chapter.json";
import dualNatureQuestions from "../../content/physics/dual-nature-of-matter/questions.json";
import atomsNucleiChapter from "../../content/physics/atoms-and-nuclei/chapter.json";
import atomsNucleiQuestions from "../../content/physics/atoms-and-nuclei/questions.json";
import electronicDevicesChapter from "../../content/physics/electronic-devices/chapter.json";
import electronicDevicesQuestions from "../../content/physics/electronic-devices/questions.json";

// Register each new verified content pack here as we ship it.
export const CONTENT_CHAPTERS_RAW: unknown[] = [
  electrostaticsChapter,
  currentElectricityChapter,
  opticsChapter,
  dualNatureChapter,
  atomsNucleiChapter,
  electronicDevicesChapter,
  magChapter,
  emiChapter,
];

export const CONTENT_QUESTIONS_RAW: unknown[] = [
  ...(Array.isArray(electrostaticsQuestions) ? electrostaticsQuestions : []),
  ...(Array.isArray(currentElectricityQuestions) ? currentElectricityQuestions : []),
  ...(Array.isArray(opticsQuestions) ? opticsQuestions : []),
  ...(Array.isArray(dualNatureQuestions) ? dualNatureQuestions : []),
  ...(Array.isArray(atomsNucleiQuestions) ? atomsNucleiQuestions : []),
  ...(Array.isArray(electronicDevicesQuestions) ? electronicDevicesQuestions : []),
  ...(Array.isArray(magQuestions) ? magQuestions : []),
  ...(Array.isArray(emiQuestions) ? emiQuestions : []),
];