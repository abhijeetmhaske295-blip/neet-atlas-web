"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Bookmark,
  AlertCircle,
  Lightbulb,
  Eye,
  ListOrdered,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { QUESTIONS } from "@/lib/questions";
import { loadNotebook, upsertEntry, type NotebookMap } from "@/lib/notebook";
import { MathText } from "@/components/reader/MathText";

function PracticeContent() {
  const searchParams = useSearchParams();
  const initialSubject = searchParams.get("subject") ?? "all";
  const initialChapter = searchParams.get("chapter") ?? "";
  const initialQ = searchParams.get("q") ?? "";

  const [subject, setSubject] = useState(initialSubject);
  const [chapter, setChapter] = useState(initialChapter);
  const [difficulty, setDifficulty] = useState("All");
  const [importantOnly, setImportantOnly] = useState(false);
  const [index, setIndex] = useState(0);

  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  const [showSteps, setShowSteps] = useState(false);

  const [notebook, setNotebook] = useState<NotebookMap>({});

  useEffect(() => {
    setNotebook(loadNotebook());
  }, []);

  const filtered = useMemo(() => {
    return QUESTIONS.filter((q) => {
      if (subject !== "all" && q.subject !== subject) return false;
      if (chapter && q.chapterSlug !== chapter) return false;
      if (difficulty !== "All" && q.difficulty !== difficulty) return false;
      if (importantOnly && !q.isImportant) return false;
      return true;
    });
  }, [subject, chapter, difficulty, importantOnly]);

  useEffect(() => {
    if (!initialQ) return;
    const found = filtered.findIndex((q) => q.id === initialQ);
    if (found >= 0) setIndex(found);
  }, [initialQ, filtered]);

  const safeIndex = index < filtered.length ? index : 0;
  const current = filtered[safeIndex];
  const saved = current ? notebook[current.id] : undefined;
  const reveal = checked || showAnswer;

  function resetToggles() {
    setSelectedOpt(null);
    setChecked(false);
    setShowHint(false);
    setShowAnswer(false);
    setShowSteps(false);
  }

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA") return;
      const k = e.key.toLowerCase();
      if (k === "h") setShowHint((v) => !v);
      else if (k === "a") setShowAnswer((v) => !v);
      else if (k === "s") setShowSteps((v) => !v);
      else if (e.key === "ArrowRight" && safeIndex < filtered.length - 1) {
        setIndex(safeIndex + 1);
        resetToggles();
      } else if (e.key === "ArrowLeft" && safeIndex > 0) {
        setIndex(safeIndex - 1);
        resetToggles();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [safeIndex, filtered.length]);

  function toggleBookmark() {
    if (!current) return;
    setNotebook(upsertEntry(current.id, { bookmark: !saved?.bookmark }));
  }

  function toggleMistake() {
    if (!current) return;
    setNotebook(upsertEntry(current.id, { mistake: !saved?.mistake }));
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div
        className="border-b pb-5"
        style={{ borderColor: "var(--rule-strong)" }}
      >
        <p className="font-mono text-xs" style={{ color: "var(--burgundy)" }}>
          Practice Bank
        </p>
        <h1 className="font-serif-display mt-1 text-4xl font-semibold tracking-tight">
          Spoiler-Safe Questions
        </h1>
        <p className="mt-1 text-sm" style={{ color: "var(--ink-secondary)" }}>
          Filter Easy → Hard. Hint, Answer, and Step-by-Step Solution stay
          independent.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 text-sm">
        <select
          value={subject}
          onChange={(e) => {
            setSubject(e.target.value);
            setChapter("");
            setIndex(0);
            resetToggles();
          }}
          className="border px-3 py-1.5"
          style={{ borderColor: "var(--rule)", backgroundColor: "var(--surface)" }}
        >
          <option value="all">All Subjects</option>
          <option value="physics">Physics</option>
          <option value="chemistry">Chemistry</option>
          <option value="biology">Biology</option>
        </select>

        <select
          value={difficulty}
          onChange={(e) => {
            setDifficulty(e.target.value);
            setIndex(0);
            resetToggles();
          }}
          className="border px-3 py-1.5"
          style={{ borderColor: "var(--rule)", backgroundColor: "var(--surface)" }}
        >
          <option value="All">Any Difficulty</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>

        <button
          onClick={() => {
            setImportantOnly((v) => !v);
            setIndex(0);
            resetToggles();
          }}
          className="border px-3 py-1.5 text-xs font-medium"
          style={{
            borderColor: importantOnly ? "var(--burgundy)" : "var(--rule)",
            backgroundColor: importantOnly
              ? "var(--burgundy-soft)"
              : "var(--surface)",
            color: importantOnly ? "var(--burgundy)" : "var(--ink-secondary)",
          }}
        >
          {importantOnly ? "High-Yield Only ✓" : "High-Yield Only"}
        </button>

        {chapter && (
          <button
            onClick={() => {
              setChapter("");
              setIndex(0);
              resetToggles();
            }}
            className="border px-3 py-1.5 text-xs font-medium"
            style={{
              borderColor: "var(--ink)",
              backgroundColor: "var(--ink)",
              color: "var(--surface)",
            }}
          >
            {chapter} ×
          </button>
        )}
      </div>

      {/* Question Card */}
      {!current ? (
        <div
          className="border border-dashed p-10 text-center text-sm"
          style={{ borderColor: "var(--rule)", color: "var(--ink-muted)" }}
        >
          No questions match these filters.
        </div>
      ) : (
        <div
          className="space-y-6 border p-6"
          style={{ borderColor: "var(--rule)", backgroundColor: "var(--surface)" }}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              <span className="capitalize" style={{ color: "var(--burgundy)" }}>
                {current.subject}
              </span>
              {current.branch && (
                <span style={{ color: "var(--ink-muted)" }}>
                  · {current.branch}
                </span>
              )}
              <span style={{ color: "var(--ink-muted)" }}>
                · {current.difficulty}
              </span>
              {current.year && (
                <span style={{ color: "var(--ink-muted)" }}>
                  · {current.year}
                </span>
              )}
              <span style={{ color: "var(--ink-muted)" }}>
                · Q{safeIndex + 1}/{filtered.length}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={toggleBookmark}
                className="inline-flex items-center gap-1 border px-2.5 py-1 text-xs font-medium"
                style={{
                  borderColor: saved?.bookmark ? "var(--ink)" : "var(--rule)",
                  backgroundColor: saved?.bookmark
                    ? "var(--ink)"
                    : "transparent",
                  color: saved?.bookmark
                    ? "var(--surface)"
                    : "var(--ink-secondary)",
                }}
              >
                <Bookmark className="h-3.5 w-3.5" />
                {saved?.bookmark ? "Saved" : "Bookmark"}
              </button>
              <button
                onClick={toggleMistake}
                className="inline-flex items-center gap-1 border px-2.5 py-1 text-xs font-medium"
                style={{
                  borderColor: saved?.mistake
                    ? "var(--burgundy)"
                    : "var(--rule)",
                  backgroundColor: saved?.mistake
                    ? "var(--burgundy-soft)"
                    : "transparent",
                  color: saved?.mistake
                    ? "var(--burgundy)"
                    : "var(--ink-secondary)",
                }}
              >
                <AlertCircle className="h-3.5 w-3.5" />
                {saved?.mistake ? "In Mistakes" : "Log Mistake"}
              </button>
            </div>
          </div>

          <div className="text-[17px] font-medium leading-relaxed">
            <MathText text={current.stem} />
          </div>

          <div className="space-y-2.5">
            {current.options.map((opt, idx) => {
              const letter = String.fromCharCode(65 + idx);
              const isSelected = selectedOpt === idx;
              const isCorrect = reveal && idx === current.correctIndex;
              const isWrong =
                checked && isSelected && idx !== current.correctIndex;

              return (
                <button
                  key={idx}
                  onClick={() => {
                    setSelectedOpt(idx);
                    setChecked(false);
                  }}
                  className="flex w-full items-center gap-3 border px-4 py-3 text-left text-sm transition-colors"
                  style={{
                    borderColor: isCorrect
                      ? "var(--forest)"
                      : isWrong
                      ? "var(--burgundy)"
                      : isSelected
                      ? "var(--ink)"
                      : "var(--rule)",
                    backgroundColor: isCorrect
                      ? "color-mix(in srgb, var(--forest) 12%, transparent)"
                      : isWrong
                      ? "var(--burgundy-soft)"
                      : isSelected
                      ? "var(--surface-tint)"
                      : "transparent",
                  }}
                >
                  <span className="font-mono text-xs font-semibold">
                    {letter}.
                  </span>
                  <MathText text={opt} />
                </button>
              );
            })}
          </div>

          {selectedOpt !== null && !checked && !showAnswer && (
            <button
              onClick={() => setChecked(true)}
              className="px-4 py-2 text-sm font-medium"
              style={{ backgroundColor: "var(--ink)", color: "var(--surface)" }}
            >
              Check Option {String.fromCharCode(65 + selectedOpt)}
            </button>
          )}

          {/* Independent Spoiler-Safe Toggles */}
          <div
            className="flex flex-wrap gap-2 border-t pt-4"
            style={{ borderColor: "var(--rule)" }}
          >
            <button
              onClick={() => setShowHint((v) => !v)}
              className="inline-flex items-center gap-1.5 border px-3 py-1.5 text-xs font-medium"
              style={{
                borderColor: showHint ? "var(--ink)" : "var(--rule)",
                backgroundColor: showHint ? "var(--surface-tint)" : "transparent",
              }}
            >
              <Lightbulb className="h-3.5 w-3.5" />
              {showHint ? "Hide Hint" : "Hint"}
            </button>
            <button
              onClick={() => setShowAnswer((v) => !v)}
              className="inline-flex items-center gap-1.5 border px-3 py-1.5 text-xs font-medium"
              style={{
                borderColor: showAnswer ? "var(--forest)" : "var(--rule)",
                backgroundColor: showAnswer
                  ? "color-mix(in srgb, var(--forest) 12%, transparent)"
                  : "transparent",
              }}
            >
              <Eye className="h-3.5 w-3.5" />
              {showAnswer ? "Hide Answer" : "Answer"}
            </button>
            <button
              onClick={() => setShowSteps((v) => !v)}
              className="inline-flex items-center gap-1.5 border px-3 py-1.5 text-xs font-medium"
              style={{
                borderColor: showSteps ? "var(--ink)" : "var(--rule)",
                backgroundColor: showSteps ? "var(--surface-tint)" : "transparent",
              }}
            >
              <ListOrdered className="h-3.5 w-3.5" />
              {showSteps ? "Hide Solution" : "Step-by-Step Solution"}
            </button>
          </div>

          {showHint && (
            <div
              className="border-l-2 py-2 pl-4 text-sm"
              style={{ borderColor: "var(--burgundy)", backgroundColor: "var(--surface-tint)" }}
            >
              <span className="font-semibold">Hint: </span>
              <MathText text={current.hint} />
            </div>
          )}

          {reveal && (
            <div
              className="border-l-2 py-2 pl-4 text-sm"
              style={{
                borderColor: "var(--forest)",
                backgroundColor: "color-mix(in srgb, var(--forest) 10%, transparent)",
              }}
            >
              <span className="font-semibold">
                Correct Answer — Option{" "}
                {String.fromCharCode(65 + current.correctIndex)}:{" "}
              </span>
              <MathText text={current.options[current.correctIndex]} />
            </div>
          )}

          {showSteps && (
            <div
              className="space-y-2 border p-4 text-sm"
              style={{ borderColor: "var(--rule)", backgroundColor: "var(--surface-tint)" }}
            >
              <p className="font-mono text-xs uppercase" style={{ color: "var(--ink-muted)" }}>
                Step-by-Step Explanation
              </p>
              <ol className="list-decimal space-y-1.5 pl-5" style={{ color: "var(--ink-secondary)" }}>
                {current.solutionSteps.map((step, i) => (
                  <li key={i}>
                    <MathText text={step} />
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      )}

      {/* Navigation */}
      {filtered.length > 0 && (
        <div className="flex items-center justify-between text-sm">
          <button
            disabled={safeIndex === 0}
            onClick={() => {
              setIndex(safeIndex - 1);
              resetToggles();
            }}
            className="inline-flex items-center gap-1 border px-3 py-1.5 disabled:opacity-40"
            style={{ borderColor: "var(--rule)" }}
          >
            <ChevronLeft className="h-4 w-4" /> Previous
          </button>
          <span className="hidden font-mono text-xs sm:inline" style={{ color: "var(--ink-muted)" }}>
            Keys: H Hint · A Answer · S Steps · ←/→
          </span>
          <button
            disabled={safeIndex >= filtered.length - 1}
            onClick={() => {
              setIndex(safeIndex + 1);
              resetToggles();
            }}
            className="inline-flex items-center gap-1 px-3 py-1.5 disabled:opacity-40"
            style={{ backgroundColor: "var(--ink)", color: "var(--surface)" }}
          >
            Next <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}

export default function PracticePage() {
  return (
    <Suspense fallback={<div className="py-12 text-sm">Loading practice bank...</div>}>
      <PracticeContent />
    </Suspense>
  );
}
