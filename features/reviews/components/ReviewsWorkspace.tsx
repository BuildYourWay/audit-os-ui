"use client";

import * as React from "react";
import Stack from "@mui/material/Stack";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import TextField from "@mui/material/TextField";
import Skeleton from "@mui/material/Skeleton";
import Alert from "@mui/material/Alert";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import { SectionCard } from "@/components/ui/SectionCard";
import { CommentItem } from "@/components/ui/CommentItem";
import { EmptyState } from "@/components/ui/EmptyState";
import { StatusChip } from "@/components/ui/StatusChip";
import { ApiError } from "@/components/ui/ApiError";
import { useReviews } from "@/features/reviews/hooks/useReviews";
import { useReview } from "@/features/reviews/hooks/useReview";
import { useWorkspace } from "@/lib/workspace-store";
import type { ReviewStatus } from "@/features/reviews/types";

function reviewStatusTone(status: ReviewStatus) {
  if (status === "approved") return { label: "Approved", tone: "success" as const };
  if (status === "rejected") return { label: "Rejected", tone: "danger" as const };
  return { label: "Pending", tone: "neutral" as const };
}

export function ReviewsWorkspace() {
  const { state } = useWorkspace();
  const queue = useReviews();
  const [activeId, setActiveId] = React.useState<string | undefined>(undefined);
  const [comment, setComment] = React.useState("");

  const queueData = queue.data;
  // Default to the first queue item when nothing is explicitly selected — derived,
  // not state, so we avoid an effect-driven initial selection.
  const active =
    (activeId ? queueData?.find((r) => r.id === activeId) : undefined) ?? queueData?.[0];
  const detail = useReview(active?.id);

  const showSkeleton = !state.hydrated || queue.loading || !queueData;

  if (queue.error) {
    return (
      <SectionCard>
        <ApiError error={queue.error} onRetry={queue.refetch} />
      </SectionCard>
    );
  }

  if (showSkeleton) {
    return (
      <Stack direction={{ xs: "column", lg: "row" }} spacing={3} sx={{ alignItems: "stretch" }}>
        <SectionCard className="w-full lg:max-w-md">
          <Stack spacing={1}>
            {[0, 1, 2].map((i) => (
              <Skeleton key={i} variant="rounded" height={64} />
            ))}
          </Stack>
        </SectionCard>
        <SectionCard className="flex-1">
          <Stack spacing={1}>
            <Skeleton variant="text" width={220} />
            <Skeleton variant="rounded" height={120} />
            <Skeleton variant="rounded" height={48} />
          </Stack>
        </SectionCard>
      </Stack>
    );
  }

  const submitComment = () => {
    if (!active) return;
    const trimmed = comment.trim();
    if (!trimmed) return;
    detail.addComment(trimmed);
    setComment("");
  };

  const stateBanner =
    detail.status === "approved" ? (
      <Alert severity="success" variant="outlined" className="rounded-lg">
        Working paper approved.
      </Alert>
    ) : detail.status === "rejected" ? (
      <Alert severity="error" variant="outlined" className="rounded-lg">
        Working paper rejected — sent back for rework.
      </Alert>
    ) : null;

  return (
    <Stack direction={{ xs: "column", lg: "row" }} spacing={3} sx={{ alignItems: "stretch" }}>
      <SectionCard
        className="w-full lg:max-w-md"
        title="Review queue"
        description="Pick a working paper to review."
      >
        {queueData.length === 0 ? (
          <EmptyState title="Nothing awaiting review" description="You're caught up." />
        ) : (
          <List dense disablePadding>
            {queueData.map((r) => {
              const tone = reviewStatusTone(r.status);
              return (
                <ListItem
                  key={r.id}
                  disablePadding
                  className="mb-1 rounded-lg"
                  secondaryAction={
                    <Stack direction="row" spacing={0.5} sx={{ alignItems: "center" }}>
                      <StatusChip
                        status={{ kind: "tone", tone: tone.tone, label: tone.label }}
                      />
                      <Chip size="small" label={r.due} variant="outlined" className="my-2" />
                    </Stack>
                  }
                >
                  <ListItemButton
                    selected={r.id === active?.id}
                    onClick={() => setActiveId(r.id)}
                    className="rounded-lg pr-44 transition-colors duration-150 hover:bg-slate-100"
                    aria-label={`Review ${r.workingPaper} for ${r.clientName}`}
                  >
                    <ListItemText
                      primary={
                        <span className="text-sm font-semibold text-slate-900">
                          {r.workingPaper}
                        </span>
                      }
                      secondary={
                        <span className="text-xs text-slate-600">
                          {r.clientName} · {r.reviewer}
                        </span>
                      }
                    />
                  </ListItemButton>
                </ListItem>
              );
            })}
          </List>
        )}
      </SectionCard>

      <SectionCard
        className="flex-1"
        title={active?.workingPaper ?? "Review notes"}
        description={active?.clientName}
      >
        {detail.error ? <ApiError error={detail.error} onRetry={detail.refetch} /> : null}
        {stateBanner}

        <div>
          <div className="mb-1 text-sm font-semibold text-slate-800">Comments timeline</div>
          {detail.loading ? (
            <Stack spacing={1}>
              <Skeleton variant="rounded" height={48} />
              <Skeleton variant="rounded" height={48} />
            </Stack>
          ) : detail.comments.length === 0 ? (
            <EmptyState
              title="No comments yet"
              description="Be the first to leave a review note."
            />
          ) : (
            <Stack divider={<div className="border-t border-slate-100" />}>
              {detail.comments.map((t) => (
                <CommentItem key={t.id} author={t.author} when={t.when} body={t.body} />
              ))}
            </Stack>
          )}
        </div>

        <Stack spacing={1}>
          <TextField
            size="small"
            placeholder="Add a review note…"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                submitComment();
              }
            }}
            multiline
            minRows={2}
            disabled={!active}
            className="bg-white"
          />
          <div>
            <Button
              size="small"
              variant="outlined"
              onClick={submitComment}
              disabled={!comment.trim() || !active}
            >
              Add note
            </Button>
          </div>
        </Stack>

        <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
          <Button
            variant="contained"
            color="success"
            fullWidth
            startIcon={<CheckRoundedIcon />}
            disabled={!active || detail.status === "approved"}
            onClick={detail.approve}
            className="transition-colors duration-150"
          >
            {detail.status === "approved" ? "Approved" : "Approve"}
          </Button>
          <Button
            variant="outlined"
            color="error"
            fullWidth
            startIcon={<CloseRoundedIcon />}
            disabled={!active || detail.status === "rejected"}
            onClick={detail.reject}
            className="transition-colors duration-150"
          >
            {detail.status === "rejected" ? "Rejected" : "Reject"}
          </Button>
        </Stack>
      </SectionCard>
    </Stack>
  );
}
