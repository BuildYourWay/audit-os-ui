"use client";

import * as React from "react";
import type { AuditSectionSlug, ProcedureStatus } from "@/features/section/types";
import type {
  ConclusionStatus,
  EvidenceFile,
  WorkingPaperLine,
} from "@/features/working-paper/types";
import { generateInsights } from "@/features/insights/lib/generateInsights";
import type { Insight } from "@/features/insights/types";

/**
 * Compute insights for the *currently active* procedure. The caller already has
 * the data loaded (working paper lines, evidence, conclusion, status) so this
 * is just a memoized wrapper around the pure rule function.
 */
export function useProcedureInsights({
  lines,
  evidence,
  conclusion,
  procedureStatus,
}: {
  engagementId?: string;
  section?: AuditSectionSlug;
  procedureId?: string;
  lines?: WorkingPaperLine[];
  evidence?: EvidenceFile[];
  conclusion?: ConclusionStatus;
  procedureStatus?: ProcedureStatus;
}): Insight[] {
  return React.useMemo(
    () => generateInsights({ lines, evidence, conclusion, procedureStatus }),
    [lines, evidence, conclusion, procedureStatus],
  );
}
