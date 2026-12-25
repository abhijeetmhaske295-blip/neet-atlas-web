"use client";

import Link from "next/link";
import { useState } from "react";
import { Flame, Search } from "lucide-react";
import { SUBJECTS, type SubjectId } from "@/lib/subjects";

export default function SubjectsPage() {
  const [selectedSubject, setSelectedSubject] = useState<SubjectId>("chemistry");
  const [selectedBranch, setSelectedBranch] = useState<string>("All");
  const [query, setQuery] = useState("");
  const [highYieldOnly, setHighYieldOnly] = useState(false);

  const subject = SUBJECTS.find((s) => s.id === selectedSubject) ?? SUBJECTS[0];

  const chapters = subject.chapters.filter((ch) => {
    if (selectedBranch !== "All" && ch.branch !== selectedBranch) return false;
    if (highYieldOnly && !ch.isHighYield) return false;
    if (query.trim() && !ch.title.toLowerCase().includes(query.toLowerCase())) return false;
    return true;
  });

  function switchSubject(id: SubjectId) {
    setSelectedSubject(id);
    setSelectedBranch("All");
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Subjects &amp; Chapters</h1>
        <p className="mt-1 text-sm" style={{ color: "var(--ink-secondary)" }}>
          Select a subject and branch to open notes, cheat sheets, and practice questions.
        </p>
      </div>

      {/* Subject Tabs */}
      <div className="flex flex-wrap gap-2">
        {SUBJECTS.map((s) => {
          const active = s.id === selectedSubject;
          return (
            <button
              key={s.id}
              onClick={() => switchSubject(s.id)}
              className="rounded-lg border px-4 py-2 text-sm font-medium transition-colors"
              style={{
                borderColor: active ? "var(--ink)" : "var(--border)",
                backgroundColor: active ? "var(--ink)" : "var(--surface)",
                color: active ? "var(--surface)" : "var(--ink)",
              }}
            >
              {s.name}
            </button>
          );
        })}
      </div>

      {/* Branch Filter + Search */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative min-w-[220px] max-w-sm flex-1">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2"
            style={{ color: "var(--ink-muted)" }}
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${subject.name} chapters...`}
            className="h-9 w-full rounded-lg border pl-9 pr-3 text-sm outline-none"
            style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
          />
        </div>

        {subject.branches && (
          <div className="flex flex-wrap gap-1.5">
            {["All", ...subject.branches].map((branch) => {
              const active = selectedBranch === branch;
              return (
                <button
                  key={branch}
                  onClick={() => setSelectedBranch(branch)}
                  className="rounded-md border px-3 py-1.5 text-xs font-medium transition-colors"
                  style={{
                    borderColor: active ? subject.colorVar : "var(--border)",
                    backgroundColor: active ? "var(--surface-alt)" : "var(--surface)",
                    color: active ? "var(--ink)" : "var(--ink-secondary)",
                  }}
                >
                  {branch}
                </button>
              );
            })}
          </div>
        )}

        <button
          onClick={() => setHighYieldOnly((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium"
          style={{
            borderColor: highYieldOnly ? "var(--yield)" : "var(--border)",
            backgroundColor: highYieldOnly ? "var(--yield-soft)" : "var(--surface)",
            color: highYieldOnly ? "var(--yield)" : "var(--ink-secondary)",
          }}
        >
          <Flame className="h-3.5 w-3.5" />
          High-Yield
        </button>
      </div>

      {/* Chapter Cards */}
      {chapters.length === 0 ? (
        <div
          className="rounded-xl border border-dashed p-10 text-center text-sm"
          style={{ borderColor: "var(--border)", color: "var(--ink-muted)" }}
        >
          No chapters match your filters.
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {chapters.map((ch) => (
            <Link
              key={ch.slug}
              href={`/subjects/${subject.id}/${ch.slug}`}
              className="rounded-xl border p-4 transition-colors hover:opacity-95"
              style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
            >
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="font-mono text-xs" style={{ color: "var(--ink-muted)" }}>
                  Class {ch.classLevel} {ch.branch ? `· ${ch.branch}` : ""}
                </span>
                {ch.isHighYield && (
                  <span
                    className="rounded px-1.5 py-0.5 text-[11px] font-semibold"
                    style={{ backgroundColor: "var(--yield-soft)", color: "var(--yield)" }}
                  >
                    High-Yield
                  </span>
                )}
              </div>
              <h3 className="text-base font-semibold tracking-tight">{ch.title}</h3>
              <p className="mt-2 text-xs" style={{ color: "var(--ink-muted)" }}>
                Notes · Cheat Sheet · NCERT Ref
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
