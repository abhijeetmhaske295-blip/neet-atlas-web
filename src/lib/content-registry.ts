import electrostaticsChapter from "../../content/physics/electrostatics/chapter.json";
import electrostaticsQuestions from "../../content/physics/electrostatics/questions.json";

// Register each new verified content pack here as we ship it.
export const CONTENT_CHAPTERS_RAW: unknown[] = [
  electrostaticsChapter,
];

export const CONTENT_QUESTIONS_RAW: unknown[] = [
  ...(Array.isArray(electrostaticsQuestions) ? electrostaticsQuestions : []),
];