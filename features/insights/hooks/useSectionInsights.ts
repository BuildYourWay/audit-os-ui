"use client";

import * as React from "react";
import { useProcedures } from "@/features/section/hooks/useProcedures";
import { useWorkspace } from "@/lib/workspace-store";
import { generateInsights } from "@/features/insights/lib/generateInsights";
import type { Insight } from "@/features/insights/types";
import type { AuditSectionSlug } from "@/features/section/types";

/**
 * Aggregate insights across all procedures in a section.
 *
 * Defaults match `useWorkingPaper` so the section banner stays consistent with
 * what the WorkingPaper component shows for any individual procedure:
 *   - **Conclusion** → overlay value, or `"pending"` for untouched procedures.
 *   - **Evidence** → overlay value, or `[]` for untouched procedures.
 *   - **Procedure status** is overlay-aware (already merged by `useProcedures`).
 *   - **Lines / variance** are only checked when the user has interacted with
 *     a procedure (overlay exists) — we don't fetch per-procedure working
 *     papers from the API just to compute variance.
 */
export function useSectionInsights(engagementId: string, section: AuditSectionSlug) {
  const procedures = useProcedures(engagementId, section);
  const { getWorkingPaperOverlay } = useWorkspace();

  const byProcedure = React.useMemo<Record<string, Insight[]>>(() => {
    if (!procedures.data) return {};
    const map: Record<string, Insight[]> = {};
    for (const p of procedures.data) {
      const overlay = getWorkingPaperOverlay(engagementId, section, p.id);
      map[p.id] = generateInsights({
        lines: overlay?.lines,
        evidence: overlay?.evidence ?? [],
        conclusion: overlay?.conclusion ?? "pending",
        procedureStatus: p.status,
      });
    }
    return map;
  }, [procedures.data, getWorkingPaperOverlay, engagementId, section]);

  const all = React.useMemo<Insight[]>(
    () => Object.values(byProcedure).flat(),
    [byProcedure],
  );

  const totalCount = all.length;
  const errorCount = all.filter((i) => i.type === "error").length;
  const warningCount = all.filter((i) => i.type === "warning").length;
  const infoCount = all.filter((i) => i.type === "info").length;

  const firstProcedureWithIssues =
    procedures.data?.find((p) => (byProcedure[p.id]?.length ?? 0) > 0) ?? null;

  return {
    loading: procedures.loading,
    error: procedures.error,
    byProcedure,
    totalCount,
    errorCount,
    warningCount,
    infoCount,
    firstProcedureWithIssues,
  };
}
