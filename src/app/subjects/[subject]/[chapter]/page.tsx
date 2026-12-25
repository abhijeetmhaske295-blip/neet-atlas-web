import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SUBJECTS } from "@/lib/subjects";
import { getChapterContent } from "@/lib/chapters";
import ChapterTabs from "@/components/reader/ChapterTabs";

export default async function ChapterPage({
  params,
}: {
  params: Promise<{ subject: string; chapter: string }>;
}) {
  const { subject, chapter } = await params;
  const content = getChapterContent(subject, chapter);
  const subjectMeta = SUBJECTS.find((s) => s.id === subject);
  const chapterMeta = subjectMeta?.chapters.find((c) => c.slug === chapter);

  if (!content) {
    return (
      <div className="space-y-4 py-10">
        <Link
          href="/subjects"
          className="inline-flex items-center gap-1.5 text-sm"
          style={{ color: "var(--ink-secondary)" }}
        >
          <ArrowLeft className="h-4 w-4" /> Back to Subject Index
        </Link>
        <h1 className="font-serif-display text-3xl font-semibold">
          {chapterMeta?.title ?? "Chapter Coming Soon"}
        </h1>
        <p className="max-w-lg text-sm" style={{ color: "var(--ink-secondary)" }}>
          Notes and cheat sheets for this chapter haven&apos;t been seeded into{" "}
          <code>src/lib/chapters.ts</code> yet. Try{" "}
          <Link href="/subjects/physics/electrostatics" className="underline">
            Electrostatics
          </Link>
          ,{" "}
          <Link href="/subjects/chemistry/thermodynamics" className="underline">
            Thermodynamics
          </Link>
          , or{" "}
          <Link href="/subjects/biology/cell-cycle" className="underline">
            Cell Cycle
          </Link>{" "}
          to test the full reader.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <Link
          href="/subjects"
          className="inline-flex items-center gap-1.5 text-xs font-medium"
          style={{ color: "var(--ink-muted)" }}
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {subjectMeta?.name ?? subject}
          {content.branch ? ` / ${content.branch}` : ""}
        </Link>

        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h1 className="font-serif-display text-4xl font-semibold tracking-tight">
            {content.title}
          </h1>
          <div className="flex items-center gap-3 font-mono text-xs">
            <span style={{ color: "var(--ink-muted)" }}>
              Class {content.classLevel}
            </span>
            {content.isHighYield && (
              <span
                className="px-2 py-0.5 font-sans font-semibold"
                style={{
                  backgroundColor: "var(--burgundy-soft)",
                  color: "var(--burgundy)",
                }}
              >
                High-Yield
              </span>
            )}
          </div>
        </div>
      </div>

      <ChapterTabs chapter={content} />
    </div>
  );
}
