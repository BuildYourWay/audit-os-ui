"use client";

import * as React from "react";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import LinearProgress from "@mui/material/LinearProgress";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Skeleton from "@mui/material/Skeleton";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import CloudUploadRoundedIcon from "@mui/icons-material/CloudUploadRounded";
import HourglassEmptyRoundedIcon from "@mui/icons-material/HourglassEmptyRounded";
import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";
import { SectionCard } from "@/components/ui/SectionCard";
import { StatusChip } from "@/components/ui/StatusChip";
import { EmptyState } from "@/components/ui/EmptyState";
import { ApiError } from "@/components/ui/ApiError";
import { useDocuments } from "@/features/documents/hooks/useDocuments";
import { useWorkspace } from "@/lib/workspace-store";
import type { DocumentStatus } from "@/features/documents/types";

function statusIcon(status: DocumentStatus) {
  if (status === "accepted")
    return <CheckCircleRoundedIcon fontSize="small" className="text-emerald-600" />;
  if (status === "uploaded")
    return <CloudUploadRoundedIcon fontSize="small" className="text-blue-600" />;
  return <HourglassEmptyRoundedIcon fontSize="small" className="text-slate-500" />;
}

export function DocumentChecklist({ engagementId }: { engagementId?: string }) {
  const { state } = useWorkspace();
  const { data, loading, error, refetch, simulateUpload, accept, reset } =
    useDocuments(engagementId);
  const fileInputs = React.useRef<Record<string, HTMLInputElement | null>>({});

  if (error) {
    return (
      <SectionCard>
        <ApiError error={error} onRetry={refetch} />
      </SectionCard>
    );
  }

  const showSkeleton = !state.hydrated || loading || !data;
  if (showSkeleton) {
    return (
      <SectionCard>
        <Stack spacing={2}>
          <Skeleton variant="text" width={160} height={20} />
          <Skeleton variant="rounded" height={8} />
          {[0, 1, 2, 3].map((i) => (
            <Skeleton key={i} variant="rounded" height={64} />
          ))}
        </Stack>
      </SectionCard>
    );
  }

  if (data.length === 0) {
    return (
      <SectionCard>
        <EmptyState
          title="No documents requested"
          description="There are no document requests for this engagement yet."
        />
      </SectionCard>
    );
  }

  const total = data.length;
  const done = data.filter((d) => d.status === "accepted").length;
  const progress = Math.round((done / total) * 100);

  return (
    <SectionCard>
      <div>
        <Stack direction="row" className="mb-1" sx={{ justifyContent: "space-between" }}>
          <Typography variant="caption" className="text-slate-600">
            Completion
          </Typography>
          <Typography variant="caption" className="text-slate-600">
            {done}/{total}
          </Typography>
        </Stack>
        <LinearProgress
          variant="determinate"
          value={progress}
          className="h-2 rounded-full transition-[width] duration-200"
          aria-label="Document completion"
        />
      </div>

      <List disablePadding>
        {data.map((d) => (
          <ListItem
            key={d.id}
            className="mb-2 rounded-lg border border-slate-200/80 bg-white px-4 py-3 transition-colors duration-150 hover:bg-slate-50"
            secondaryAction={
              <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                <StatusChip status={{ kind: "document", value: d.status }} />
                {d.status === "not_uploaded" ? (
                  <Button
                    size="small"
                    variant="outlined"
                    startIcon={<CloudUploadRoundedIcon fontSize="small" />}
                    onClick={() => fileInputs.current[d.id]?.click()}
                  >
                    Upload
                  </Button>
                ) : null}
                {d.status === "uploaded" ? (
                  <>
                    <Button
                      size="small"
                      variant="contained"
                      color="success"
                      startIcon={<CheckCircleRoundedIcon fontSize="small" />}
                      onClick={() => accept(d.id)}
                    >
                      Accept
                    </Button>
                    <Button
                      size="small"
                      variant="text"
                      startIcon={<RefreshRoundedIcon fontSize="small" />}
                      onClick={() => reset(d.id)}
                    >
                      Reset
                    </Button>
                  </>
                ) : null}
                {d.status === "accepted" ? (
                  <Button
                    size="small"
                    variant="text"
                    startIcon={<RefreshRoundedIcon fontSize="small" />}
                    onClick={() => reset(d.id)}
                  >
                    Reset
                  </Button>
                ) : null}
                <input
                  ref={(el) => {
                    fileInputs.current[d.id] = el;
                  }}
                  type="file"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) simulateUpload(d.id, { name: file.name });
                    e.currentTarget.value = "";
                  }}
                />
              </Stack>
            }
          >
            <ListItemIcon className="min-w-9">{statusIcon(d.status)}</ListItemIcon>
            <ListItemText
              primary={<span className="text-sm font-medium text-slate-900">{d.title}</span>}
              secondary={
                <span className="text-slate-600">
                  Due {d.due}
                  {d.fileName ? ` · ${d.fileName}` : ""}
                </span>
              }
            />
          </ListItem>
        ))}
      </List>
    </SectionCard>
  );
}
