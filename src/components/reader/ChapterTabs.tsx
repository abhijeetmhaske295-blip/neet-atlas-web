"use client";

import Link from "next/link";
import { useState } from "react";
import { ExternalLink, ArrowRight, Copy, Check } from "lucide-react";
import type { ChapterContent } from "@/types/content";
import { FormulaBlock, MathText } from "./MathText";

type TabId = "notes" | "cheatsheet" | "ncert";

export default function ChapterTabs({ chapter }: { chapter: ChapterContent }) {
  const [tab, setTab] = useState<TabId>("notes");
  const [copiedTex, setCopiedTex] = useState<string | null>(null);

  function copyFormula(tex: string) {
    navigator.clipboard?.writeText(tex);
    setCopiedTex(tex);
    setTimeout(() => setCopiedTex(null), 1500);
  }

  return (
    <div className="space-y-8">
      {/* Underline Tab Bar */}
      <div
        className="flex flex-wrap items-center justify-between gap-4 border-b"
        style={{ borderColor: "var(--rule)" }}
      >
        <div className="flex items-center gap-6">
          {(
            [
              { id: "notes", label: "Short Notes" },
              { id: "cheatsheet", label: "Cheat Sheet" },
              { id: "ncert", label: "NCERT Reference" },
            ] as const
          ).map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setTab(item.id)}
                className="border-b-2 pb-3 text-sm font-medium transition-colors"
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

        <Link
          href={`/practice?subject=${chapter.subject}&chapter=${chapter.slug}`}
          className="mb-2 inline-flex items-center gap-1.5 text-sm font-medium transition-opacity hover:opacity-75"
          style={{ color: "var(--burgundy)" }}
        >
          Practice Questions
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Tab 1: Short Notes */}
      {tab === "notes" && (
        <div className="max-w-3xl space-y-8">
          {chapter.shortNotes.map((section, idx) => (
            <article key={idx} className="space-y-2.5">
              <h2 className="font-serif-display text-2xl font-semibold tracking-tight">
                {section.heading}
              </h2>
              <p
                className="text-[15.5px] leading-relaxed"
                style={{ color: "var(--ink-secondary)" }}
              >
                <MathText text={section.body} />
              </p>
              {section.keyPoint && (
                <div
                  className="border-l-2 py-1 pl-4 text-sm"
                  style={{
                    borderColor: "var(--burgundy)",
                    color: "var(--ink)",
                  }}
                >
                  <span className="font-semibold">Key Point: </span>
                  <MathText text={section.keyPoint} />
                </div>
              )}
              {section.diagram && (
                <figure className="mt-4 overflow-hidden border border-black/10 bg-white p-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={section.diagram.src}
                    alt={section.diagram.alt}
                    className="mx-auto max-h-[360px] w-auto object-contain"
                    loading="lazy"
                  />
                  {section.diagram.caption && (
                    <figcaption
                      className="mt-2 border-t border-black/10 pt-2 text-center text-xs"
                      style={{ color: "#57534e" }}
                    >
                      {section.diagram.caption}
                    </figcaption>
                  )}
                </figure>
              )}
            </article>
          ))}
        </div>
      )}

      {/* Tab 2: Cheat Sheet (KaTeX Formulas + Table) */}
      {tab === "cheatsheet" && (
        <div className="space-y-8">
          <div className="grid gap-4 md:grid-cols-2">
            {chapter.cheatSheet.formulas.map((f, idx) => (
              <div
                key={idx}
                className="flex flex-col justify-between gap-2 border p-4"
                style={{
                  borderColor: "var(--rule)",
                  backgroundColor: "var(--surface)",
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold">{f.label}</span>
                  <button
                    onClick={() => copyFormula(f.tex)}
                    className="inline-flex items-center gap-1 font-mono text-[11px] transition-opacity hover:opacity-70"
                    style={{ color: "var(--ink-muted)" }}
                  >
                    {copiedTex === f.tex ? (
                      <>
                        <Check className="h-3 w-3" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" /> LaTeX
                      </>
                    )}
                  </button>
                </div>
                <FormulaBlock tex={f.tex} />
                {f.note && (
                  <p className="text-xs" style={{ color: "var(--ink-muted)" }}>
                    {f.note}
                  </p>
                )}
              </div>
            ))}
          </div>

          {chapter.cheatSheet.quickTable && (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr
                    className="border-b text-left text-xs font-medium tracking-wide"
                    style={{
                      borderColor: "var(--rule-strong)",
                      color: "var(--ink-muted)",
                    }}
                  >
                    {chapter.cheatSheet.quickTable.headers.map((h) => (
                      <th key={h} className="py-2.5 pr-4 font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {chapter.cheatSheet.quickTable.rows.map((row, rIdx) => (
                    <tr
                      key={rIdx}
                      className="border-b"
                      style={{ borderColor: "var(--rule)" }}
                    >
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className="py-3 pr-4"
                          style={{ color: "var(--ink-secondary)" }}
                        >
                          <MathText text={cell} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Tab 3: Official NCERT Reference */}
      {tab === "ncert" && (
        <div className="max-w-2xl space-y-5">
          <div
            className="border p-5"
            style={{
              borderColor: "var(--rule)",
              backgroundColor: "var(--surface)",
            }}
          >
            <p className="font-mono text-xs" style={{ color: "var(--burgundy)" }}>
              Official Textbook Reference
            </p>
            <h3 className="font-serif-display mt-1 text-2xl font-semibold">
              {chapter.ncertRef.bookTitle}
            </h3>
            <p className="mt-1 text-sm" style={{ color: "var(--ink-secondary)" }}>
              {chapter.ncertRef.chapterLabel}
            </p>
            <a
              href={chapter.ncertRef.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 px-4 py-2 text-sm font-medium transition-opacity hover:opacity-90"
              style={{ backgroundColor: "var(--ink)", color: "var(--surface)" }}
            >
              Open Official NCERT Portal
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="space-y-2">
            <h4 className="text-sm font-semibold">What to focus on while reading NCERT:</h4>
            <ul className="list-disc space-y-1.5 pl-5 text-sm" style={{ color: "var(--ink-secondary)" }}>
              {chapter.ncertRef.focusPoints.map((pt, i) => (
                <li key={i}>{pt}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}