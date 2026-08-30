"use client";

import { useApi } from "@/lib/hooks/useApi";
import { getMissingDocuments } from "@/lib/api/document.api";

export function useMissingDocuments(clientName?: string) {
  return useApi(() => getMissingDocuments(clientName), [clientName]);
}
