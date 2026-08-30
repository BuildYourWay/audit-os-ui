"use client";

import { useApi } from "@/lib/hooks/useApi";
import { getClients } from "@/lib/api/engagement.api";

export function useClients() {
  return useApi(() => getClients(), []);
}
