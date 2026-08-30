"use client";

import { useApi } from "@/lib/hooks/useApi";
import { getEngagement } from "@/lib/api/engagement.api";

export function useEngagement(id: string | undefined) {
  return useApi(() => (id ? getEngagement(id) : Promise.resolve(null)), [id]);
}
