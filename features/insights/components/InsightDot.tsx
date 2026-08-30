import * as React from "react";
import type { InsightType } from "@/features/insights/types";

type Tone = InsightType | "ok";

const DOT_TONE: Record<Tone, string> = {
  error: "bg-rose-500",
  warning: "bg-amber-500",
  info: "bg-blue-500",
  ok: "bg-emerald-500",
};

const RING_TONE: Record<Tone, string> = {
  error: "ring-rose-200",
  warning: "ring-amber-200",
  info: "ring-blue-200",
  ok: "ring-emerald-200",
};

export function InsightDot({
  severity,
  size = "sm",
  className,
}: {
  /** Worst severity for the row, or `null` for "all clear". */
  severity: InsightType | null;
  size?: "sm" | "md";
  className?: string;
}) {
  const tone: Tone = severity ?? "ok";
  return (
    <span
      role="presentation"
      aria-hidden="true"
      className={[
        "inline-block shrink-0 rounded-full ring-2",
        size === "md" ? "size-2.5" : "size-2",
        DOT_TONE[tone],
        RING_TONE[tone],
        className ?? "",
      ]
        .filter(Boolean)
        .join(" ")}
    />
  );
}
