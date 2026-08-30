"use client";

import * as React from "react";
import { useApi } from "@/lib/hooks/useApi";
import { getReviewComments } from "@/lib/api/review.api";
import { useWorkspace } from "@/lib/workspace-store";
import type { ReviewComment, ReviewStatus } from "@/features/reviews/types";

export function useReview(id: string | undefined) {
  const enabled = Boolean(id);
  const commentsQuery = useApi(
    () => (id ? getReviewComments(id) : Promise.resolve([] as ReviewComment[])),
    [id],
  );
  const { getReviewOverlay, setReviewStatus, addReviewComment } = useWorkspace();
  const overlay = id ? getReviewOverlay(id) : undefined;

  const seedComments = React.useMemo<ReviewComment[]>(
    () => commentsQuery.data ?? [],
    [commentsQuery.data],
  );
  const status: ReviewStatus = overlay?.status ?? "pending";
  const comments = React.useMemo<ReviewComment[]>(() => {
    if (!enabled) return [];
    return overlay?.comments ?? seedComments;
  }, [enabled, overlay, seedComments]);

  return {
    status,
    comments,
    loading: commentsQuery.loading,
    error: commentsQuery.error,
    refetch: commentsQuery.refetch,
    approve: () => id && setReviewStatus(id, seedComments, "approved"),
    reject: () => id && setReviewStatus(id, seedComments, "rejected"),
    addComment: (body: string) => id && addReviewComment(id, seedComments, body),
  };
}
