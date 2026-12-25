import { z } from "zod";

export const DifficultySchema = z.enum(["Easy", "Medium", "Hard"]);

export const FormulaItemSchema = z.object({
  label: z.string().min(1),
  tex: z.string().min(1),
  note: z.string().default(""),
});

export const QuestionSchema = z.object({
  id: z.string().min(1),
  subject: z.enum(["physics", "chemistry", "biology"]),
  chapterSlug: z.string().min(1),
  branch: z.string().optional(),
  year: z.number().int().min(2015).max(2026).optional(),
  difficulty: DifficultySchema,
  isImportant: z.boolean().default(false),
  stem: z.string().min(1),
  options: z.array(z.string()).length(4),
  correctIndex: z.number().int().min(0).max(3),
  hint: z.string().min(1),
  solutionSteps: z.array(z.string()).min(1),
});

export const ChapterContentSchema = z.object({
  slug: z.string().min(1),
  subject: z.enum(["physics", "chemistry", "biology"]),
  branch: z.string().optional(),
  title: z.string().min(1),
  classLevel: z.union([z.literal(11), z.literal(12)]),
  isHighYield: z.boolean().default(false),
  shortNotes: z.array(
    z.object({
      heading: z.string(),
      body: z.string(),
      keyPoint: z.string().optional(),
  diagram: z.object({
    src: z.string(),
    alt: z.string(),
    caption: z.string().optional(),
  }).optional(),
    })
  ),
  cheatSheet: z.object({
    formulas: z.array(FormulaItemSchema),
    quickTable: z
      .object({
        headers: z.array(z.string()),
        rows: z.array(z.array(z.string())),
      })
      .optional(),
  }),
  ncertRef: z.object({
    bookTitle: z.string(),
    chapterLabel: z.string(),
    officialUrl: z.string().url(),
    focusPoints: z.array(z.string()),
  }),
});

export type Question = z.infer<typeof QuestionSchema>;
export type ChapterContent = z.infer<typeof ChapterContentSchema>;