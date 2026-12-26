export const SITE_CONFIG = {
  name: "NEET Atlas",
  tagline: "Free, ad-free, offline-first study index for NEET (UG).",
  /** Replace with your Google Form, GitHub Issues URL, or mailto link. */
  reportUrl: "mailto:hello@neetatlas.in",
  disclaimer:
    "NEET Atlas is an independent educational project and is not affiliated with, endorsed by, or connected to NTA, NCERT, or MCC. Always verify official dates, syllabus updates, and counselling notices on the official government portals.",
};

export function buildReportHref(context: string): string {
  const { reportUrl } = SITE_CONFIG;
  if (reportUrl.startsWith("mailto:")) {
    const subject = encodeURIComponent(`[NEET Atlas Error] ${context}`);
    const body = encodeURIComponent(
      `Location: ${context}\nWhat looks wrong:\nSuggested fix (optional):\n`
    );
    return `${reportUrl}?subject=${subject}&body=${body}`;
  }
  return reportUrl;
}