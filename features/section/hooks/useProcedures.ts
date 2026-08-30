"use client";

import * as React from "react";
import { useApi } from "@/lib/hooks/useApi";
import { getProcedures } from "@/lib/api/section.api";
import type { AuditSectionSlug, Procedure } from "@/features/section/types";
import { useWorkspace } from "@/lib/workspace-store";

export function useProcedures(engagementId: string, section: AuditSectionSlug) {
  const query = useApi(() => getProcedures(engagementId, section), [engagementId, section]);
  const { getProcedureStatusOverlay, getSelectedProcedureId, selectProcedure } = useWorkspace();

  const data = React.useMemo<Procedure[] | null>(() => {
    if (!query.data) return null;
    return query.data.map((p) => ({
      ...p,
      status: getProcedureStatusOverlay(engagementId, section, p.id) ?? p.status,
    }));
  }, [query.data, getProcedureStatusOverlay, engagementId, section]);

  const fallbackId = data?.[0]?.id ?? "";
  const selectedId = getSelectedProcedureId(engagementId, section, fallbackId);
  const selected = data?.find((p) => p.id === selectedId) ?? null;

  return {
    data,
    loading: query.loading,
    error: query.error,
    refetch: query.refetch,
    selectedId,
    selected,
    selectProcedure: (procedureId: string) =>
      selectProcedure(engagementId, section, procedureId),
  };
}
