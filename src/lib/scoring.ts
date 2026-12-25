import type { Question } from "@/types/content";

export interface SubjectBreakdown {
  subject: string;
  total: number;
  correct: number;
  wrong: number;
  unattempted: number;
  score: number;
  maxScore: number;
  accuracy: number;
}

export interface MockAnalysis {
  totalQuestions: number;
  correct: number;
  wrong: number;
  unattempted: number;
  score: number;
  maxScore: number;
  negativeLost: number;
  accuracy: number;
  avgTimeSec: number;
  bySubject: SubjectBreakdown[];
  weakChapters: { subject: string; chapterSlug: string; wrongCount: number }[];
}

export function analyzeMockAttempt(
  questions: Question[],
  answers: Record<string, number>,
  timeSpentSec: number
): MockAnalysis {
  let correct = 0;
  let wrong = 0;
  let unattempted = 0;

  const subjectMap = new Map<string, SubjectBreakdown>();
  const weakMap = new Map<string, { subject: string; chapterSlug: string; wrongCount: number }>();

  for (const q of questions) {
    const pick = answers[q.id];
    if (!subjectMap.has(q.subject)) {
      subjectMap.set(q.subject, {
        subject: q.subject,
        total: 0,
        correct: 0,
        wrong: 0,
        unattempted: 0,
        score: 0,
        maxScore: 0,
        accuracy: 0,
      });
    }
    const bucket = subjectMap.get(q.subject)!;
    bucket.total += 1;
    bucket.maxScore += 4;

    if (pick === undefined) {
      unattempted += 1;
      bucket.unattempted += 1;
    } else if (pick === q.correctIndex) {
      correct += 1;
      bucket.correct += 1;
      bucket.score += 4;
    } else {
      wrong += 1;
      bucket.wrong += 1;
      bucket.score -= 1;
      const key = `${q.subject}:${q.chapterSlug}`;
      const w = weakMap.get(key) ?? {
        subject: q.subject,
        chapterSlug: q.chapterSlug,
        wrongCount: 0,
      };
      w.wrongCount += 1;
      weakMap.set(key, w);
    }
  }

  const bySubject = Array.from(subjectMap.values()).map((b) => {
    const attempted = b.correct + b.wrong;
    return {
      ...b,
      accuracy: attempted > 0 ? Math.round((b.correct / attempted) * 100) : 0,
    };
  });

  const attempted = correct + wrong;
  const maxScore = questions.length * 4;

  return {
    totalQuestions: questions.length,
    correct,
    wrong,
    unattempted,
    score: correct * 4 - wrong,
    maxScore,
    negativeLost: wrong,
    accuracy: attempted > 0 ? Math.round((correct / attempted) * 100) : 0,
    avgTimeSec: attempted > 0 ? Math.round(timeSpentSec / attempted) : 0,
    bySubject,
    weakChapters: Array.from(weakMap.values()).sort(
      (a, b) => b.wrongCount - a.wrongCount
    ),
  };
}
