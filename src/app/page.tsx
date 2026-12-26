import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SUBJECTS } from "@/lib/subjects";
import { HomeFaq } from "@/components/HomeFaq";

export default function HomePage() {
  return (
    <div className="space-y-14">
      {/* Editorial Masthead Opening */}
      <section
        className="border-b pb-10 pt-4"
        style={{ borderColor: "var(--rule-strong)" }}
      >
        <div className="max-w-3xl space-y-4">
          <p
            className="font-mono text-xs tracking-wide"
            style={{ color: "var(--burgundy)" }}
          >
            Physics · Chemistry · Biology — NCERT-Grounded Edition
          </p>
          <h1 className="font-serif-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-6xl">
            An uncluttered reference atlas for NEET (UG).
          </h1>
          <p
            className="max-w-xl text-base leading-relaxed"
            style={{ color: "var(--ink-secondary)" }}
          >
            Concise chapter notes, formula cheat sheets, NCERT reading references, and graded practice questions built without ads or distraction.
          </p>
          <div className="flex flex-wrap items-center gap-6 pt-2">
            <Link
              href="/subjects"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium transition-opacity hover:opacity-90"
              style={{ backgroundColor: "var(--burgundy)", color: "#fff" }}
            >
              Open Subject Index
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/practice"
              className="border-b pb-0.5 text-sm font-medium transition-opacity hover:opacity-70"
              style={{ borderColor: "var(--ink)", color: "var(--ink)" }}
            >
              Go straight to Practice
            </Link>
          </div>
        </div>
      </section>

      {/* Three-Column Editorial Subject Index */}
      <section>
        <div
          className="grid gap-10 md:grid-cols-3 md:gap-0 md:divide-x"
          style={{ borderColor: "var(--rule)" }}
        >
          {SUBJECTS.map((subject, idx) => (
            <div
              key={subject.id}
              className={`flex flex-col justify-between space-y-6 ${
                idx === 0 ? "md:pr-8" : idx === 1 ? "md:px-8" : "md:pl-8"
              }`}
              style={{ borderColor: "var(--rule)" }}
            >
              <div className="space-y-2.5">
                <div className="flex items-baseline justify-between">
                  <span
                    className="font-mono text-xs"
                    style={{ color: "var(--ink-muted)" }}
                  >
                    {idx === 0 ? "I." : idx === 1 ? "II." : "III."}
                  </span>
                  <span
                    className="font-mono text-xs"
                    style={{ color: "var(--ink-muted)" }}
                  >
                    {subject.chapters.length} chapters
                  </span>
                </div>
                <h2 className="font-serif-display text-3xl font-semibold tracking-tight">
                  {subject.name}
                </h2>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "var(--ink-secondary)" }}
                >
                  {subject.description}
                </p>

                {subject.branches && (
                  <ul className="space-y-1 pt-2 text-sm">
                    {subject.branches.map((branch) => {
                      const count = subject.chapters.filter(
                        (c) => c.branch === branch
                      ).length;
                      return (
                        <li
                          key={branch}
                          className="flex items-center justify-between border-b py-1.5"
                          style={{ borderColor: "var(--rule)" }}
                        >
                          <span>{branch}</span>
                          <span
                            className="font-mono text-xs"
                            style={{ color: "var(--ink-muted)" }}
                          >
                            {count}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>

              <Link
                href={`/subjects?subject=${subject.id}`}
                className="inline-flex items-center gap-1.5 text-sm font-medium transition-opacity hover:opacity-70"
                style={{ color: "var(--burgundy)" }}
              >
                Explore {subject.name}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </section>
          <HomeFaq />
    </div>
  );
}