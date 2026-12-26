"use client";

import { Flag } from "lucide-react";
import { buildReportHref } from "@/lib/site";

interface ReportMistakeLinkProps {
  /** e.g. "phy-kin-004" or "physics/kinematics" */
  context: string;
  label?: string;
  className?: string;
}

export function ReportMistakeLink({
  context,
  label = "Found a mistake? Report it",
  className = "",
}: ReportMistakeLinkProps) {
  const href = buildReportHref(context);
  const isExternal = href.startsWith("http");

  return (
    <a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      className={`inline-flex items-center gap-1.5 text-xs text-stone-500 underline decoration-stone-300 underline-offset-4 transition-colors hover:text-[#6b1d2e] hover:decoration-[#6b1d2e] dark:text-stone-400 dark:decoration-stone-600 dark:hover:text-rose-300 ${className}`}
    >
      <Flag className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}