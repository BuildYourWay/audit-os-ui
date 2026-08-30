"use client";

import * as React from "react";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import Skeleton from "@mui/material/Skeleton";
import Stack from "@mui/material/Stack";
import { EmptyState } from "@/components/ui/EmptyState";
import { ApiError } from "@/components/ui/ApiError";
import { useReviews } from "@/features/reviews/hooks/useReviews";

export function PendingReviewsList({
  limit,
  clientFilter,
}: {
  limit?: number;
  clientFilter?: string;
} = {}) {
  const { data, loading, error, refetch } = useReviews({
    pendingOnly: true,
    clientFilter,
    limit,
  });

  if (error) return <ApiError error={error} onRetry={refetch} />;

  if (loading || !data) {
    return (
      <Stack spacing={1}>
        {[0, 1, 2].map((i) => (
          <Skeleton key={i} variant="rounded" height={48} />
        ))}
      </Stack>
    );
  }

  if (data.length === 0) {
    return (
      <EmptyState
        title="No reviews waiting"
        description="Everything in this list has been approved or rejected."
      />
    );
  }

  return (
    <List dense disablePadding>
      {data.map((r) => (
        <ListItem key={r.id} disablePadding className="py-2">
          <ListItemText
            primary={<span className="text-sm font-medium text-slate-900">{r.workingPaper}</span>}
            secondary={
              <span className="text-slate-600">
                {r.clientName} · {r.reviewer} · Due {r.due}
              </span>
            }
          />
        </ListItem>
      ))}
    </List>
  );
}
