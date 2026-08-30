"use client";

import { useApi } from "@/lib/hooks/useApi";
import { getSections } from "@/lib/api/section.api";

export function useSections(engagementId: string) {
  return useApi(() => getSections(engagementId), [engagementId]);
}
