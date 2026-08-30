"use client";

import * as React from "react";
import { useApi } from "@/lib/hooks/useApi";
import { getWorkingPaper } from "@/lib/api/workingPaper.api";
import { useWorkspace } from "@/lib/workspace-store";
import type { AuditSectionSlug } from "@/features/section/types";
import type { ConclusionStatus, WorkingPaper } from "@/features/working-paper/types";

export function useWorkingPaper(
  engagementId: string,
  section: AuditSectionSlug,
  procedureId: string,
) {
  const enabled = Boolean(procedureId);
  const query = useApi(
    () => (enabled ? getWorkingPaper(engagementId, section, procedureId) : Promise.resolve(null)),
    [engagementId, section, procedureId],
  );
  const {
    getWorkingPaperOverlay,
    updateWorkingPaperLine,
    setWorkingPaperConclusion,
    attachWorkingPaperEvidence,
  } = useWorkspace();

  const overlay = enabled
    ? getWorkingPaperOverlay(engagementId, section, procedureId)
    : undefined;
  const seedLines = React.useMemo(() => query.data?.lines ?? [], [query.data]);

  const data = React.useMemo<WorkingPaper | null>(() => {
    if (!enabled) return null;
    if (overlay) return overlay;
    if (!query.data) return null;
    return {
      procedureId,
      lines: query.data.lines,
      conclusion: "pending",
      evidence: [],
      updatedAt: 0,
    };
  }, [enabled, overlay, query.data, procedureId]);

  const updateLine = React.useCallback(
    (index: number, field: "previousYear" | "currentYear", value: number) => {
      if (!enabled) return;
      updateWorkingPaperLine(engagementId, section, procedureId, seedLines, index, field, value);
    },
    [enabled, updateWorkingPaperLine, engagementId, section, procedureId, seedLines],
  );

  const setConclusion = React.useCallback(
    (conclusion: ConclusionStatus) => {
      if (!enabled) return;
      setWorkingPaperConclusion(engagementId, section, procedureId, seedLines, conclusion);
    },
    [enabled, setWorkingPaperConclusion, engagementId, section, procedureId, seedLines],
  );

  const attachEvidence = React.useCallback(
    (file: { name: string; size: number }) => {
      if (!enabled) return;
      attachWorkingPaperEvidence(engagementId, section, procedureId, seedLines, file);
    },
    [enabled, attachWorkingPaperEvidence, engagementId, section, procedureId, seedLines],
  );

  return {
    data,
    loading: query.loading,
    error: query.error,
    refetch: query.refetch,
    updateLine,
    setConclusion,
    attachEvidence,
  };
}
