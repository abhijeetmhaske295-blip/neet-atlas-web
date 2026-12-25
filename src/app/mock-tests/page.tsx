"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Clock, Flag, RotateCcw, ArrowRight } from "lucide-react";
import { QUESTIONS } from "@/lib/questions";
import { analyzeMockAttempt, type MockAnalysis } from "@/lib/scoring";
import { MathText } from "@/components/reader/MathText";

type Phase = "setup" | "running" | "result";

function formatTime(sec: number) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export default function MockTestsPage() {
  const [phase, setPhase] = useState<Phase>("setup");
  const [subjectFilter, setSubjectFilter] = useState("all");
  const [durationMin, setDurationMin] = useState(10);

  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [marked, setMarked] = useState<Record<string, boolean>>({});
  const [remainingSec, setRemainingSec] = useState(600);
  const [analysis, setAnalysis] = useState<MockAnalysis | null>(null);

  const answersRef = useRef<Record<string, number>>({});
  const elapsedRef = useRef(0);

  useEffect(() => {
    answersRef.current = answers;
  }, [answers]);

  const examQuestions = useMemo(() => {
    return subjectFilter === "all"
      ? QUESTIONS
      : QUESTIONS.filter((q) => q.subject === subjectFilter);
  }, [subjectFilter]);

  const finishExam = useCallback(
    (finalElapsed?: number) => {
      const used = finalElapsed ?? elapsedRef.current;
      const result = analyzeMockAttempt(examQuestions, answersRef.current, used);
      setAnalysis(result);
      setPhase("result");
      try {
        const prev = JSON.parse(
          localStorage.getItem("neet_atlas_mock_history_v1") ?? "[]"
        );
        prev.unshift({
          date: new Date().toISOString(),
          subject: subjectFilter,
          score: result.score,
          maxScore: result.maxScore,
          accuracy: result.accuracy,
        });
        localStorage.setItem(
          "neet_atlas_mock_history_v1",
          JSON.stringify(prev.slice(0, 10))
        );
      } catch {}
    },
    [examQuestions, subjectFilter]
  );

  useEffect(() => {
    if (phase !== "running") return;
    const id = window.setInterval(() => {
      elapsedRef.current += 1;
      setRemainingSec((r) => {
        if (r <= 1) {
          window.clearInterval(id);
          finishExam(elapsedRef.current);
          return 0;
        }
        return r - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase, finishExam]);

  function startExam() {
    answersRef.current = {};
    elapsedRef.current = 0;
    setAnswers({});
    setMarked({});
    setCurrentIdx(0);
    setRemainingSec(durationMin * 60);
    setAnalysis(null);
    setPhase("running");
  }

  if (phase === "setup") {
    return (
      <div className="mx-auto max-w-2xl space-y-8">
        <div className="border-b pb-5" style={{ borderColor: "var(--rule-strong)" }}>
          <p className="font-mono text-xs" style={{ color: "var(--burgundy)" }}>
            NEET Marking Scheme (+4 / -1 / 0)
          </p>
          <h1 className="font-serif-display mt-1 text-4xl font-semibold tracking-tight">
            Timed Mock Exam
          </h1>
          <p className="mt-1 text-sm" style={{ color: "var(--ink-secondary)" }}>
            Simulate exam pressure with an OMR question palette and get a detailed breakdown of negative marks lost and weak chapters.
          </p>
        </div>

        <div className="space-y-5 border p-6" style={{ borderColor: "var(--rule)", backgroundColor: "var(--surface)" }}>
          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--ink-muted)" }}>
              Scope
            </label>
            <select
              value={subjectFilter}
              onChange={(e) => setSubjectFilter(e.target.value)}
              className="w-full border px-3 py-2 text-sm"
              style={{ borderColor: "var(--rule)", backgroundColor: "var(--bg)" }}
            >
              <option value="all">Full Mixed Set ({QUESTIONS.length} questions)</option>
              <option value="physics">Physics Only ({QUESTIONS.filter((q) => q.subject === "physics").length} questions)</option>
              <option value="chemistry">Chemistry Only ({QUESTIONS.filter((q) => q.subject === "chemistry").length} questions)</option>
              <option value="biology">Biology Only ({QUESTIONS.filter((q) => q.subject === "biology").length} questions)</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--ink-muted)" }}>
              Duration (minutes)
            </label>
            <div className="flex gap-2">
              {[5, 10, 15, 20].map((m) => (
                <button
                  key={m}
                  onClick={() => setDurationMin(m)}
                  className="border px-4 py-1.5 font-mono text-sm"
                  style={{
                    borderColor: durationMin === m ? "var(--ink)" : "var(--rule)",
                    backgroundColor: durationMin === m ? "var(--ink)" : "transparent",
                    color: durationMin === m ? "var(--surface)" : "var(--ink)",
                  }}
                >
                  {m}m
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={startExam}
            disabled={examQuestions.length === 0}
            className="inline-flex w-full items-center justify-center gap-2 py-2.5 text-sm font-medium disabled:opacity-40"
            style={{ backgroundColor: "var(--burgundy)", color: "#fff" }}
          >
            Start Mock Test ({examQuestions.length} Qs)
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    );
  }

  if (phase === "result" && analysis) {
    return (
      <div className="space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b pb-5" style={{ borderColor: "var(--rule-strong)" }}>
          <div>
            <p className="font-mono text-xs" style={{ color: "var(--burgundy)" }}>
              Post-Test Analysis
            </p>
            <h1 className="font-serif-display mt-1 text-4xl font-semibold tracking-tight">
              Score: {analysis.score} / {analysis.maxScore}
            </h1>
          </div>
          <button
            onClick={() => setPhase("setup")}
            className="inline-flex items-center gap-2 border px-4 py-2 text-sm font-medium"
            style={{ borderColor: "var(--rule)", backgroundColor: "var(--surface)" }}
          >
            <RotateCcw className="h-4 w-4" /> New Mock
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
          {[
            { label: "Correct (+4)", value: analysis.correct, color: "var(--forest)" },
            { label: "Wrong (-1)", value: analysis.wrong, color: "var(--burgundy)" },
            { label: "Unattempted", value: analysis.unattempted, color: "var(--ink-muted)" },
            { label: "Accuracy", value: `${analysis.accuracy}%`, color: "var(--ink)" },
            { label: "Avg Time / Q", value: `${analysis.avgTimeSec}s`, color: "var(--ink)" },
          ].map((k) => (
            <div key={k.label} className="border p-4" style={{ borderColor: "var(--rule)", backgroundColor: "var(--surface)" }}>
              <div className="font-mono text-2xl font-semibold" style={{ color: k.color }}>
                {k.value}
              </div>
              <div className="mt-0.5 text-xs" style={{ color: "var(--ink-muted)" }}>
                {k.label}
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-3 border p-5" style={{ borderColor: "var(--rule)", backgroundColor: "var(--surface)" }}>
          <h2 className="font-serif-display text-2xl font-semibold">Subject Breakdown</h2>
          <div className="space-y-3 pt-1">
            {analysis.bySubject.map((s) => (
              <div key={s.subject} className="space-y-1">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium capitalize">{s.subject}</span>
                  <span className="font-mono text-xs" style={{ color: "var(--ink-secondary)" }}>
                    {s.score}/{s.maxScore} pts | {s.accuracy}% accuracy ({s.correct}C / {s.wrong}W / {s.unattempted}U)
                  </span>
                </div>
                <div className="h-2 w-full" style={{ backgroundColor: "var(--surface-tint)" }}>
                  <div
                    className="h-full"
                    style={{
                      width: `${Math.max(0, (s.score / Math.max(1, s.maxScore)) * 100)}%`,
                      backgroundColor: "var(--burgundy)",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {analysis.weakChapters.length > 0 && (
          <div className="space-y-3 border p-5" style={{ borderColor: "var(--rule)", backgroundColor: "var(--surface)" }}>
            <h2 className="font-serif-display text-2xl font-semibold">Chapters to Revise</h2>
            <p className="text-sm" style={{ color: "var(--ink-secondary)" }}>
              You lost <strong>{analysis.negativeLost} mark{analysis.negativeLost === 1 ? "" : "s"}</strong> to negative marking. Revisit these cheat sheets directly:
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              {analysis.weakChapters.map((w) => (
                <Link
                  key={`${w.subject}:${w.chapterSlug}`}
                  href={`/subjects/${w.subject}/${w.chapterSlug}`}
                  className="inline-flex items-center gap-2 border px-3.5 py-2 text-sm font-medium"
                  style={{ borderColor: "var(--burgundy)", color: "var(--burgundy)" }}
                >
                  Revise {w.chapterSlug} ({w.wrongCount} wrong)
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  const q = examQuestions[currentIdx];
  const currentPick = q ? answers[q.id] : undefined;
  const isMarked = q ? !!marked[q.id] : false;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-4" style={{ borderColor: "var(--rule-strong)" }}>
        <div className="font-mono text-sm">
          Question <strong>{currentIdx + 1}</strong> of {examQuestions.length}
        </div>
        <div className="flex items-center gap-4">
          <span
            className="inline-flex items-center gap-1.5 border px-3 py-1 font-mono text-sm font-semibold"
            style={{
              borderColor: remainingSec < 60 ? "var(--burgundy)" : "var(--rule)",
              color: remainingSec < 60 ? "var(--burgundy)" : "var(--ink)",
            }}
          >
            <Clock className="h-4 w-4" />
            {formatTime(remainingSec)}
          </span>
          <button
            onClick={() => finishExam()}
            className="px-4 py-1.5 text-sm font-medium"
            style={{ backgroundColor: "var(--burgundy)", color: "#fff" }}
          >
            Submit Exam
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_240px]">
        <div className="space-y-5 border p-6" style={{ borderColor: "var(--rule)", backgroundColor: "var(--surface)" }}>
          <div className="font-mono text-xs capitalize" style={{ color: "var(--ink-muted)" }}>
            {q.subject} | {q.difficulty}
          </div>
          <div className="text-[17px] font-medium leading-relaxed">
            <MathText text={q.stem} />
          </div>
          <div className="space-y-2.5">
            {q.options.map((opt, idx) => {
              const selected = currentPick === idx;
              return (
                <button
                  key={idx}
                  onClick={() => setAnswers((a) => ({ ...a, [q.id]: idx }))}
                  className="flex w-full items-center gap-3 border px-4 py-3 text-left text-sm"
                  style={{
                    borderColor: selected ? "var(--ink)" : "var(--rule)",
                    backgroundColor: selected ? "var(--surface-tint)" : "transparent",
                  }}
                >
                  <span className="font-mono text-xs font-semibold">
                    {String.fromCharCode(65 + idx)}.
                  </span>
                  <MathText text={opt} />
                </button>
              );
            })}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-t pt-4" style={{ borderColor: "var(--rule)" }}>
            <div className="flex gap-2">
              <button
                onClick={() =>
                  setAnswers((a) => {
                    const copy = { ...a };
                    delete copy[q.id];
                    return copy;
                  })
                }
                className="border px-3 py-1.5 text-xs"
                style={{ borderColor: "var(--rule)" }}
              >
                Clear
              </button>
              <button
                onClick={() => setMarked((m) => ({ ...m, [q.id]: !m[q.id] }))}
                className="inline-flex items-center gap-1 border px-3 py-1.5 text-xs"
                style={{
                  borderColor: isMarked ? "var(--burgundy)" : "var(--rule)",
                  color: isMarked ? "var(--burgundy)" : "var(--ink-secondary)",
                }}
              >
                <Flag className="h-3.5 w-3.5" />
                {isMarked ? "Marked" : "Mark for Review"}
              </button>
            </div>
            <div className="flex gap-2">
              <button
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx((i) => i - 1)}
                className="border px-3 py-1.5 text-xs disabled:opacity-40"
                style={{ borderColor: "var(--rule)" }}
              >
                Prev
              </button>
              <button
                disabled={currentIdx >= examQuestions.length - 1}
                onClick={() => setCurrentIdx((i) => i + 1)}
                className="px-3 py-1.5 text-xs disabled:opacity-40"
                style={{ backgroundColor: "var(--ink)", color: "var(--surface)" }}
              >
                Next
              </button>
            </div>
          </div>
        </div>

        <aside className="space-y-3 border p-4" style={{ borderColor: "var(--rule)", backgroundColor: "var(--surface)" }}>
          <p className="font-mono text-xs uppercase" style={{ color: "var(--ink-muted)" }}>
            OMR Palette
          </p>
          <div className="grid grid-cols-5 gap-2">
            {examQuestions.map((item, i) => {
              const isAns = answers[item.id] !== undefined;
              const isFlag = !!marked[item.id];
              const isCur = i === currentIdx;
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentIdx(i)}
                  className="h-9 border font-mono text-xs font-semibold"
                  style={{
                    borderColor: isCur ? "var(--ink)" : "var(--rule)",
                    backgroundColor: isFlag
                      ? "var(--burgundy)"
                      : isAns
                      ? "var(--forest)"
                      : "var(--surface-tint)",
                    color: isFlag || isAns ? "#fff" : "var(--ink)",
                  }}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>
          <div className="space-y-1 pt-2 text-[11px]" style={{ color: "var(--ink-muted)" }}>
            <div>Green: Answered</div>
            <div>Burgundy: Marked for Review</div>
          </div>
        </aside>
      </div>
    </div>
  );
}