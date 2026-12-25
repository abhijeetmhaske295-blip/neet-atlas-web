"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Download, Check, Trash2, ArrowUpRight } from "lucide-react";
import { QUESTIONS } from "@/lib/questions";
import { loadNotebook, upsertEntry, type NotebookMap } from "@/lib/notebook";
import { MathText } from "@/components/reader/MathText";

type Tab = "all" | "mistakes" | "bookmarks" | "review";

export default function NotebookPage() {
  const [notebook, setNotebook] = useState<NotebookMap>({});
  const [tab, setTab] = useState<Tab>("all");

  useEffect(() => {
    setNotebook(loadNotebook());
  }, []);

  const entries = Object.entries(notebook)
    .map(([id, meta]) => ({ q: QUESTIONS.find((x) => x.id === id), meta }))
    .filter((item): item is { q: (typeof QUESTIONS)[number]; meta: NotebookMap[string] } => Boolean(item.q))
    .sort((a, b) => b.meta.updatedAt - a.meta.updatedAt);

  const filtered = entries.filter(({ meta }) => {
    if (tab === "mistakes") return meta.mistake;
    if (tab === "bookmarks") return meta.bookmark;
    if (tab === "review") return !meta.reviewed;
    return true;
  });

  function exportJson() {
    const blob = new Blob([JSON.stringify(notebook, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "neet-atlas-notebook.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-8">
      <div
        className="flex flex-wrap items-end justify-between gap-4 border-b pb-5"
        style={{ borderColor: "var(--rule-strong)" }}
      >
        <div>
          <p className="font-mono text-xs" style={{ color: "var(--burgundy)" }}>
            Local Storage
          </p>
          <h1 className="font-serif-display mt-1 text-4xl font-semibold tracking-tight">
            Mistake Notebook
          </h1>
          <p className="mt-1 text-sm" style={{ color: "var(--ink-secondary)" }}>
            Saved directly in your browser. Zero login required.
          </p>
        </div>

        <button
          onClick={exportJson}
          className="inline-flex items-center gap-2 border px-3.5 py-2 text-xs font-medium"
          style={{ borderColor: "var(--rule)", backgroundColor: "var(--surface)" }}
        >
          <Download className="h-3.5 w-3.5" />
          Export JSON
        </button>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-6 border-b" style={{ borderColor: "var(--rule)" }}>
        {(
          [
            { id: "all", label: `All (${entries.length})` },
            { id: "mistakes", label: `Mistakes (${entries.filter((e) => e.meta.mistake).length})` },
            { id: "bookmarks", label: `Bookmarks (${entries.filter((e) => e.meta.bookmark).length})` },
            { id: "review", label: `Needs Review (${entries.filter((e) => !e.meta.reviewed).length})` },
          ] as const
        ).map((item) => {
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              className="border-b-2 pb-2.5 text-sm font-medium"
              style={{
                borderColor: active ? "var(--burgundy)" : "transparent",
                color: active ? "var(--ink)" : "var(--ink-muted)",
              }}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div
          className="border border-dashed p-12 text-center text-sm"
          style={{ borderColor: "var(--rule)", color: "var(--ink-muted)" }}
        >
          <p>No saved items here yet.</p>
          <Link
            href="/practice"
            className="mt-3 inline-block border-b pb-0.5 font-medium"
            style={{ borderColor: "var(--ink)", color: "var(--ink)" }}
          >
            Go solve a practice question
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map(({ q, meta }) => (
            <div
              key={q.id}
              className="space-y-3 border p-5"
              style={{ borderColor: "var(--rule)", backgroundColor: "var(--surface)" }}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                  <span className="capitalize" style={{ color: "var(--burgundy)" }}>
                    {q.subject}
                  </span>
                  <span style={{ color: "var(--ink-muted)" }}>
                    · {q.difficulty}
                  </span>
                  {meta.mistake && (
                    <span
                      className="px-1.5 py-0.5 font-sans text-[11px] font-semibold"
                      style={{ backgroundColor: "var(--burgundy-soft)", color: "var(--burgundy)" }}
                    >
                      Mistake
                    </span>
                  )}
                  {meta.bookmark && (
                    <span
                      className="px-1.5 py-0.5 font-sans text-[11px] font-semibold"
                      style={{ backgroundColor: "var(--surface-tint)", color: "var(--ink)" }}
                    >
                      Bookmarked
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() =>
                      setNotebook(upsertEntry(q.id, { reviewed: !meta.reviewed }))
                    }
                    className="inline-flex items-center gap-1 border px-2.5 py-1 text-xs"
                    style={{
                      borderColor: meta.reviewed ? "var(--forest)" : "var(--rule)",
                      color: meta.reviewed ? "var(--forest)" : "var(--ink-secondary)",
                    }}
                  >
                    <Check className="h-3.5 w-3.5" />
                    {meta.reviewed ? "Reviewed" : "Mark Reviewed"}
                  </button>
                  <Link
                    href={`/practice?subject=${q.subject}&q=${q.id}`}
                    className="inline-flex items-center gap-1 border px-2.5 py-1 text-xs"
                    style={{ borderColor: "var(--rule)" }}
                  >
                    Open <ArrowUpRight className="h-3 w-3" />
                  </Link>
                  <button
                    onClick={() =>
                      setNotebook(
                        upsertEntry(q.id, {
                          bookmark: false,
                          mistake: false,
                          note: "",
                        })
                      )
                    }
                    className="p-1.5"
                    aria-label="Remove entry"
                    style={{ color: "var(--ink-muted)" }}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="text-sm font-medium leading-relaxed">
                <MathText text={q.stem} />
              </div>

              <textarea
                value={meta.note}
                onChange={(e) =>
                  setNotebook(upsertEntry(q.id, { note: e.target.value }))
                }
                placeholder="Write why you missed this (e.g., forgot sign convention, mixed up Diplotene vs Pachytene)..."
                className="w-full border p-2.5 text-sm outline-none"
                rows={2}
                style={{
                  borderColor: "var(--rule)",
                  backgroundColor: "var(--surface-tint)",
                }}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
