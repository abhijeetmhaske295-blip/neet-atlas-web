import electrostaticsChapter from "../../content/physics/electrostatics/chapter.json";
import electrostaticsQuestions from "../../content/physics/electrostatics/questions.json";
import currentElectricityChapter from "../../content/physics/current-electricity/chapter.json";
import currentElectricityQuestions from "../../content/physics/current-electricity/questions.json";
import opticsChapter from "../../content/physics/ray-wave-optics/chapter.json";
import opticsQuestions from "../../content/physics/ray-wave-optics/questions.json";
import dualNatureChapter from "../../content/physics/dual-nature-of-matter/chapter.json";
import dualNatureQuestions from "../../content/physics/dual-nature-of-matter/questions.json";

// Register each new verified content pack here as we ship it.
export const CONTENT_CHAPTERS_RAW: unknown[] = [
  electrostaticsChapter,
  currentElectricityChapter,
  opticsChapter,
  dualNatureChapter,
];

export const CONTENT_QUESTIONS_RAW: unknown[] = [
  ...(Array.isArray(electrostaticsQuestions) ? electrostaticsQuestions : []),
  ...(Array.isArray(currentElectricityQuestions) ? currentElectricityQuestions : []),
  ...(Array.isArray(opticsQuestions) ? opticsQuestions : []),
  ...(Array.isArray(dualNatureQuestions) ? dualNatureQuestions : []),
];