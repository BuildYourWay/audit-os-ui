"use client";

import * as React from "react";
import { useApi } from "@/lib/hooks/useApi";
import { getReviews } from "@/lib/api/review.api";
import { useWorkspace } from "@/lib/workspace-store";
import type { ReviewWithStatus } from "@/features/reviews/types";

export type UseReviewsOptions = {
  clientFilter?: string;
  pendingOnly?: boolean;
  limit?: number;
};

export function useReviews({
  clientFilter,
  pendingOnly,
  limit,
}: UseReviewsOptions = {}) {
  const query = useApi(() => getReviews(), []);
  const { getReviewOverlay } = useWorkspace();

  const data = React.useMemo<ReviewWithStatus[] | null>(() => {
    if (!query.data) return null;
    let list = query.data.map((r) => ({
      ...r,
      status: getReviewOverlay(r.id)?.status ?? "pending",
    })) as ReviewWithStatus[];
    if (clientFilter) list = list.filter((r) => r.clientName === clientFilter);
    if (pendingOnly) list = list.filter((r) => r.status === "pending");
    if (typeof limit === "number") list = list.slice(0, limit);
    return list;
  }, [query.data, getReviewOverlay, clientFilter, pendingOnly, limit]);

  return {
    data,
    loading: query.loading,
    error: query.error,
    refetch: query.refetch,
  };
}
