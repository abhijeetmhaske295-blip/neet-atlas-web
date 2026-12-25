import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SUBJECTS } from "@/lib/subjects";

export default function HomePage() {
  return (
    <div className="space-y-10">
      <section className="max-w-2xl space-y-3 pt-4">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Calm, structured NEET (UG) preparation.
        </h1>
        <p className="text-base leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
          Short notes, KaTeX formula cheat sheets, NCERT reference pointers, and Easy-to-Hard practice questions organized across Physics, Chemistry, and Biology.
        </p>
        <div className="pt-2">
          <Link
            href="/subjects"
            className="inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-opacity hover:opacity-90"
            style={{ backgroundColor: "var(--ink)", color: "var(--surface)" }}
          >
            Browse Subjects
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {SUBJECTS.map((subject) => (
          <Link
            key={subject.id}
            href={`/subjects?subject=${subject.id}`}
            className="group rounded-xl border p-5 transition-colors"
            style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
          >
            <div className="mb-3 flex items-center justify-between">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: subject.colorVar }}
              />
              <span className="font-mono text-xs" style={{ color: "var(--ink-muted)" }}>
                {subject.chapters.length} chapters
              </span>
            </div>
            <h2 className="text-lg font-semibold tracking-tight">{subject.name}</h2>
            <p className="mt-1 text-sm" style={{ color: "var(--ink-secondary)" }}>
              {subject.description}
            </p>
            {subject.branches && (
              <div className="mt-4 flex flex-wrap gap-1.5">
                {subject.branches.map((b) => (
                  <span
                    key={b}
                    className="rounded-md px-2 py-0.5 text-xs font-medium"
                    style={{ backgroundColor: "var(--surface-alt)", color: "var(--ink-secondary)" }}
                  >
                    {b}
                  </span>
                ))}
              </div>
            )}
          </Link>
        ))}
      </section>
    </div>
  );
}