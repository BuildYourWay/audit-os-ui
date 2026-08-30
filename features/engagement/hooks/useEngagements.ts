"use client";

import { useApi } from "@/lib/hooks/useApi";
import { getEngagements } from "@/lib/api/engagement.api";

export function useEngagements() {
  return useApi(() => getEngagements(), []);
}
