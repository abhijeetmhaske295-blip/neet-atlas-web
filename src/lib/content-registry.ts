import electrostaticsChapter from "../../content/physics/electrostatics/chapter.json";
import electrostaticsQuestions from "../../content/physics/electrostatics/questions.json";
import currentElectricityChapter from "../../content/physics/current-electricity/chapter.json";
import currentElectricityQuestions from "../../content/physics/current-electricity/questions.json";

// Register each new verified content pack here as we ship it.
export const CONTENT_CHAPTERS_RAW: unknown[] = [
  electrostaticsChapter,
  currentElectricityChapter,
];

export const CONTENT_QUESTIONS_RAW: unknown[] = [
  ...(Array.isArray(electrostaticsQuestions) ? electrostaticsQuestions : []),
  ...(Array.isArray(currentElectricityQuestions) ? currentElectricityQuestions : []),
];