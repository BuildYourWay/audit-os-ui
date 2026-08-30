import * as React from "react";
import Chip, { type ChipProps } from "@mui/material/Chip";
import type { DocumentStatus } from "@/features/documents/types";
import type { EngagementStatus } from "@/features/engagement/types";
import type { ProcedureStatus } from "@/features/section/types";

type Tone = "neutral" | "info" | "warning" | "success" | "danger";

const toneToChipProps: Record<Tone, Partial<ChipProps>> = {
  neutral: { variant: "outlined", className: "border-slate-200 text-slate-700" },
  info: { color: "primary", variant: "outlined" },
  warning: { color: "warning", variant: "outlined" },
  success: { color: "success", variant: "outlined" },
  danger: { color: "error", variant: "outlined" },
};

export type StatusKind =
  | { kind: "engagement"; value: EngagementStatus }
  | { kind: "procedure"; value: ProcedureStatus }
  | { kind: "document"; value: DocumentStatus }
  | { kind: "tone"; tone: Tone; label: string };

function resolve(status: StatusKind): { label: string; tone: Tone } {
  switch (status.kind) {
    case "engagement": {
      const map: Record<EngagementStatus, Tone> = {
        Planning: "neutral",
        Fieldwork: "info",
        Review: "warning",
        Reporting: "success",
      };
      return { label: status.value, tone: map[status.value] };
    }
    case "procedure": {
      const map: Record<ProcedureStatus, { label: string; tone: Tone }> = {
        open: { label: "Open", tone: "neutral" },
        in_progress: { label: "In progress", tone: "info" },
        cleared: { label: "Cleared", tone: "success" },
      };
      return map[status.value];
    }
    case "document": {
      const map: Record<DocumentStatus, { label: string; tone: Tone }> = {
        not_uploaded: { label: "Missing", tone: "neutral" },
        uploaded: { label: "Uploaded", tone: "info" },
        accepted: { label: "Accepted", tone: "success" },
      };
      return map[status.value];
    }
    case "tone":
      return { label: status.label, tone: status.tone };
  }
}

export function StatusChip({
  status,
  size = "small",
  className,
}: {
  status: StatusKind;
  size?: ChipProps["size"];
  className?: string;
}) {
  const { label, tone } = resolve(status);
  const base = toneToChipProps[tone];
  return (
    <Chip
      size={size}
      label={label}
      {...base}
      className={[base.className, className].filter(Boolean).join(" ")}
    />
  );
}
