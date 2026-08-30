"use client";

import * as React from "react";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import Typography from "@mui/material/Typography";
import Skeleton from "@mui/material/Skeleton";
import { StatusChip } from "@/components/ui/StatusChip";
import { EmptyState } from "@/components/ui/EmptyState";
import { ApiError } from "@/components/ui/ApiError";
import { useProcedures } from "@/features/section/hooks/useProcedures";
import { useSectionInsights } from "@/features/insights/hooks/useSectionInsights";
import { InsightDot } from "@/features/insights/components/InsightDot";
import { worstSeverity } from "@/features/insights/types";
import { useWorkspace } from "@/lib/workspace-store";
import type { AuditSectionSlug } from "@/features/section/types";

export function ProcedureList({
  engagementId,
  section,
  title,
}: {
  engagementId: string;
  section: AuditSectionSlug;
  title: string;
}) {
  const { state } = useWorkspace();
  const { data, loading, error, refetch, selectedId, selectProcedure } = useProcedures(
    engagementId,
    section,
  );
  const { byProcedure } = useSectionInsights(engagementId, section);
  const showSkeleton = !state.hydrated || loading;

  return (
    <div className="flex h-full min-h-[520px] flex-col rounded-lg border border-slate-200/80 bg-white">
      <div className="border-b border-slate-200/80 px-4 py-3">
        <Typography variant="subtitle2" className="text-slate-800">
          Procedures
        </Typography>
        <Typography variant="caption" className="text-slate-500">
          {title}
        </Typography>
      </div>

      {error ? (
        <div className="p-3">
          <ApiError error={error} onRetry={refetch} />
        </div>
      ) : showSkeleton || !data ? (
        <div className="space-y-2 p-3">
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} variant="rounded" height={56} />
          ))}
        </div>
      ) : data.length === 0 ? (
        <div className="p-4">
          <EmptyState
            title="No procedures available"
            description="There are no procedures defined for this section yet."
          />
        </div>
      ) : (
        <List
          dense
          disablePadding
          className="flex-1 overflow-auto p-2"
          aria-label="Audit procedures"
        >
          {data.map((p) => {
            const isSelected = p.id === selectedId;
            const severity = worstSeverity(byProcedure[p.id] ?? []);
            const issueCount = byProcedure[p.id]?.length ?? 0;
            const dotLabel =
              issueCount === 0
                ? "All clear"
                : `${issueCount} ${issueCount === 1 ? "issue" : "issues"}`;
            return (
              <ListItemButton
                key={p.id}
                selected={isSelected}
                onClick={() => selectProcedure(p.id)}
                className="mb-1 rounded-lg transition-colors duration-150 hover:bg-slate-100"
                aria-current={isSelected ? "true" : undefined}
              >
                <ListItemText
                  primary={
                    <span className="flex items-center gap-2">
                      <span className="font-mono text-xs text-slate-500">{p.ref}</span>
                      <span className="flex-1 text-sm font-medium text-slate-900">{p.title}</span>
                      <span
                        className="inline-flex shrink-0 items-center"
                        title={dotLabel}
                        aria-label={dotLabel}
                      >
                        <InsightDot severity={severity} size="md" />
                      </span>
                    </span>
                  }
                  secondary={<StatusChip status={{ kind: "procedure", value: p.status }} />}
                  slotProps={{
                    secondary: { component: "div", className: "mt-1" },
                  }}
                />
              </ListItemButton>
            );
          })}
        </List>
      )}
    </div>
  );
}
