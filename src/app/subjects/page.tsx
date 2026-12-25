"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import { SUBJECTS, type SubjectId } from "@/lib/subjects";

export default function SubjectsPage() {
  const [selectedSubject, setSelectedSubject] = useState<SubjectId>("chemistry");
  const [selectedBranch, setSelectedBranch] = useState<string>("All");
  const [query, setQuery] = useState("");
  const [highYieldOnly, setHighYieldOnly] = useState(false);

  const subject =
    SUBJECTS.find((s) => s.id === selectedSubject) ?? SUBJECTS[0];

  const chapters = subject.chapters.filter((ch) => {
    if (selectedBranch !== "All" && ch.branch !== selectedBranch) return false;
    if (highYieldOnly && !ch.isHighYield) return false;
    if (query.trim() && !ch.title.toLowerCase().includes(query.toLowerCase()))
      return false;
    return true;
  });

  function switchSubject(id: SubjectId) {
    setSelectedSubject(id);
    setSelectedBranch("All");
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div
        className="flex flex-wrap items-end justify-between gap-4 border-b pb-5"
        style={{ borderColor: "var(--rule-strong)" }}
      >
        <div>
          <p
            className="font-mono text-xs"
            style={{ color: "var(--burgundy)" }}
          >
            Subject Index
          </p>
          <h1 className="font-serif-display mt-1 text-4xl font-semibold tracking-tight">
            {subject.name}
          </h1>
        </div>

        {/* Underline Subject Switcher */}
        <div className="flex items-center gap-6">
          {SUBJECTS.map((s) => {
            const active = s.id === selectedSubject;
            return (
              <button
                key={s.id}
                onClick={() => switchSubject(s.id)}
                className="border-b-2 pb-1 text-sm font-medium transition-colors"
                style={{
                  borderColor: active ? "var(--burgundy)" : "transparent",
                  color: active ? "var(--ink)" : "var(--ink-muted)",
                }}
              >
                {s.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Sub-division & Filter Strip */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-4">
          {subject.branches && (
            <div className="flex items-center gap-3">
              {["All", ...subject.branches].map((branch) => {
                const active = selectedBranch === branch;
                return (
                  <button
                    key={branch}
                    onClick={() => setSelectedBranch(branch)}
                    className="border-b pb-0.5 text-sm transition-colors"
                    style={{
                      borderColor: active ? "var(--ink)" : "transparent",
                      color: active ? "var(--ink)" : "var(--ink-secondary)",
                      fontWeight: active ? 600 : 400,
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
            className="px-2.5 py-1 text-xs font-medium transition-colors"
            style={{
              backgroundColor: highYieldOnly
                ? "var(--burgundy)"
                : "var(--surface-tint)",
              color: highYieldOnly ? "#fff" : "var(--burgundy)",
            }}
          >
            {highYieldOnly ? "Showing High-Yield Only" : "Filter High-Yield"}
          </button>
        </div>

        <div className="relative w-full max-w-xs">
          <Search
            className="pointer-events-none absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2"
            style={{ color: "var(--ink-muted)" }}
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${subject.name} chapters...`}
            className="w-full border-b bg-transparent py-1.5 pl-6 text-sm outline-none"
            style={{ borderColor: "var(--rule)" }}
          />
        </div>
      </div>

      {/* Editorial Chapter Ledger */}
      <div className="border-t" style={{ borderColor: "var(--rule)" }}>
        {chapters.length === 0 ? (
          <p
            className="py-12 text-center text-sm"
            style={{ color: "var(--ink-muted)" }}
          >
            No chapters match your current filter.
          </p>
        ) : (
          chapters.map((ch, idx) => (
            <Link
              key={ch.slug}
              href={`/subjects/${subject.id}/${ch.slug}`}
              className="group grid grid-cols-[36px_1fr_auto] items-center gap-4 border-b py-4 transition-colors sm:grid-cols-[44px_1fr_140px_90px_28px]"
              style={{ borderColor: "var(--rule)" }}
            >
              <span
                className="font-mono text-xs"
                style={{ color: "var(--ink-muted)" }}
              >
                {String(idx + 1).padStart(2, "0")}
              </span>

              <div>
                <div className="font-serif-display text-xl font-medium tracking-tight group-hover:underline">{ch.title}</div>{ch.description && <p className="mt-1 line-clamp-2 text-xs leading-relaxed" style={{ color: "var(--ink-muted)" }}>{ch.description}</p>}
                <div
                  className="mt-0.5 text-xs sm:hidden"
                  style={{ color: "var(--ink-muted)" }}
                >
                  Class {ch.classLevel} {ch.branch ? `· ${ch.branch}` : ""}
                </div>
              </div>

              <span
                className="hidden text-xs sm:inline"
                style={{ color: "var(--ink-secondary)" }}
              >
                {ch.branch ?? subject.name}
              </span>

              <span
                className="hidden font-mono text-xs sm:inline"
                style={{ color: "var(--ink-muted)" }}
              >
                Class {ch.classLevel}
              </span>

              <div className="flex items-center justify-end gap-2">
                {ch.isHighYield && (
                  <span
                    className="h-2 w-2 rounded-full"
                    title="High-Yield Chapter"
                    style={{ backgroundColor: "var(--burgundy)" }}
                  />
                )}
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  style={{ color: "var(--ink-muted)" }}
                />
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}