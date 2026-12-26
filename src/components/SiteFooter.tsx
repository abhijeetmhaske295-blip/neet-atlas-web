import { SITE_CONFIG } from "@/lib/site";
import { ReportMistakeLink } from "@/components/ReportMistakeLink";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-stone-200 bg-[#faf9f5] dark:border-stone-800 dark:bg-stone-950">
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="font-serif text-base font-semibold text-[#161412] dark:text-stone-100">
              {SITE_CONFIG.name}
            </p>
            <p className="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
              {SITE_CONFIG.tagline}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <ReportMistakeLink context="General site feedback" />
            <a
              href="https://neet.nta.nic.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-stone-500 hover:text-[#6b1d2e] dark:text-stone-400 dark:hover:text-rose-300"
            >
              NTA NEET
            </a>
            <a
              href="https://ncert.nic.in/textbook.php"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-stone-500 hover:text-[#6b1d2e] dark:text-stone-400 dark:hover:text-rose-300"
            >
              NCERT Textbooks
            </a>
          </div>
        </div>
        <p className="mt-5 border-t border-stone-200/80 pt-4 text-xs leading-relaxed text-stone-500 dark:border-stone-800 dark:text-stone-400">
          {SITE_CONFIG.disclaimer}
        </p>
      </div>
    </footer>
  );
}