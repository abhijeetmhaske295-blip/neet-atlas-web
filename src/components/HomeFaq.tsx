"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    q: "Is NEET Atlas really 100% free and ad-free?",
    a: "Yes. Every chapter note, original diagram, KaTeX formula sheet, practice MCQ, and Error Notebook feature is free with no ads and no paywall.",
  },
  {
    q: "Do I need to create an account to study?",
    a: "No. NEET Atlas is guest-first—your practice progress and Error Notebook work locally right in your browser without any sign-in popup.",
  },
  {
    q: "Which subjects are included right now?",
    a: "v1.0 launches with complete Physics coverage (all 19 Class 11 & 12 chapters, 81 original diagrams, and 468 verified MCQs). Chemistry and Biology packs will follow in future updates.",
  },
  {
    q: "Is this an official NTA or NCERT website?",
    a: "No. NEET Atlas is an independent study platform inspired by the NCERT syllabus. Always confirm official exam notifications, syllabus changes, and counselling schedules on neet.nta.nic.in and mcc.nic.in.",
  },
  {
    q: "What if I spot a typo or wrong answer?",
    a: "Click 'Found a mistake? Report it' on any chapter page or footer. Every report helps keep the question bank accurate for everyone.",
  },
];

export function HomeFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      aria-labelledby="faq-heading"
      className="mx-auto max-w-3xl px-4 py-12 sm:px-6"
    >
      <h2
        id="faq-heading"
        className="font-serif text-2xl font-semibold tracking-tight text-[#161412] dark:text-stone-100"
      >
        Common questions
      </h2>
      <div className="mt-5 divide-y divide-stone-200 rounded-xl border border-stone-200 bg-white dark:divide-stone-800 dark:border-stone-800 dark:bg-stone-900">
        {FAQS.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={item.q}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-medium text-[#161412] transition-colors hover:bg-stone-50 dark:text-stone-100 dark:hover:bg-stone-800/60"
              >
                <span>{item.q}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-stone-500 transition-transform ${
                    isOpen ? "rotate-180 text-[#6b1d2e] dark:text-rose-300" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
              {isOpen && (
                <p className="px-5 pb-4 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
                  {item.a}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}