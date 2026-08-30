"use client";

import * as React from "react";
import { useApi } from "@/lib/hooks/useApi";
import { getDocuments } from "@/lib/api/document.api";
import { useWorkspace } from "@/lib/workspace-store";
import type { DocumentRequest } from "@/features/documents/types";

export function useDocuments(engagementId?: string) {
  const query = useApi(() => getDocuments(engagementId), [engagementId]);
  const { getDocumentOverlay, setDocumentStatus } = useWorkspace();

  const data = React.useMemo<DocumentRequest[] | null>(() => {
    if (!query.data) return null;
    return query.data.map((d) => {
      const overlay = getDocumentOverlay(d.id);
      return overlay ? { ...d, ...overlay } : d;
    });
  }, [query.data, getDocumentOverlay]);

  return {
    data,
    loading: query.loading,
    error: query.error,
    refetch: query.refetch,
    simulateUpload: (id: string, file: { name: string }) =>
      setDocumentStatus(id, "uploaded", file.name),
    accept: (id: string) => {
      const current = getDocumentOverlay(id);
      setDocumentStatus(id, "accepted", current?.fileName);
    },
    reset: (id: string) => setDocumentStatus(id, "not_uploaded", undefined),
  };
}
