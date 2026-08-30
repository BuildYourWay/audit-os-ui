"use client";

import * as React from "react";
import { useSectionInsights } from "@/features/insights/hooks/useSectionInsights";
import { useWorkspace } from "@/lib/workspace-store";
import type { AuditSectionSlug } from "@/features/section/types";

export function SectionInsightSummary({
  engagementId,
  section,
}: {
  engagementId: string;
  section: AuditSectionSlug;
}) {
  const { totalCount, errorCount, warningCount, firstProcedureWithIssues, loading } =
    useSectionInsights(engagementId, section);
  const { selectProcedure } = useWorkspace();

  if (loading) return null;

  if (totalCount === 0) {
    return (
      <div
        className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-900"
        role="status"
      >
        <span aria-hidden="true" className="inline-block size-2 rounded-full bg-emerald-500" />
        <span className="font-medium">All clear</span>
        <span className="text-emerald-800">No issues detected in this section.</span>
      </div>
    );
  }

  const tone =
    errorCount > 0
      ? {
          container: "border-rose-200 bg-rose-50 text-rose-900",
          dot: "bg-rose-500",
          accent: "text-rose-800",
        }
      : warningCount > 0
        ? {
            container: "border-amber-200 bg-amber-50 text-amber-900",
            dot: "bg-amber-500",
            accent: "text-amber-800",
          }
        : {
            container: "border-blue-200 bg-blue-50 text-blue-900",
            dot: "bg-blue-500",
            accent: "text-blue-800",
          };

  const noun = totalCount === 1 ? "issue" : "issues";
  const handleClick = () => {
    if (firstProcedureWithIssues) {
      selectProcedure(engagementId, section, firstProcedureWithIssues.id);
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={!firstProcedureWithIssues}
      className={[
        "flex w-full items-center gap-2 rounded-lg border px-3 py-2 text-left text-sm transition-colors duration-150",
        tone.container,
        firstProcedureWithIssues
          ? "cursor-pointer hover:brightness-[0.98]"
          : "cursor-default opacity-90",
      ].join(" ")}
      aria-label={`${totalCount} ${noun} detected in this section`}
    >
      <span aria-hidden="true" className={["inline-block size-2 rounded-full", tone.dot].join(" ")} />
      <span className="font-semibold">
        {totalCount} {noun} detected in this section
      </span>
      {errorCount > 0 || warningCount > 0 ? (
        <span className={["ml-auto text-xs", tone.accent].join(" ")}>
          {errorCount > 0 ? `${errorCount} error${errorCount === 1 ? "" : "s"}` : null}
          {errorCount > 0 && warningCount > 0 ? " · " : null}
          {warningCount > 0
            ? `${warningCount} warning${warningCount === 1 ? "" : "s"}`
            : null}
        </span>
      ) : null}
    </button>
  );
}
