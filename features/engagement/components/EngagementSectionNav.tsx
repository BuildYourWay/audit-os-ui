"use client";

import * as React from "react";
import Link from "next/link";
import { useSelectedLayoutSegments } from "next/navigation";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import Skeleton from "@mui/material/Skeleton";
import { useSections } from "@/features/section/hooks/useSections";
import { ApiError } from "@/components/ui/ApiError";

export function EngagementSectionNav({ engagementId }: { engagementId: string }) {
  const segments = useSelectedLayoutSegments();
  const activeSlug = segments[0] === "sections" ? segments[1] ?? "" : "";
  const { data, loading, error, refetch } = useSections(engagementId);

  if (loading || !data) {
    return (
      <Stack
        direction="row"
        spacing={1}
        className="overflow-x-auto rounded-lg border border-slate-200/80 bg-white p-2"
        sx={{ flexWrap: "nowrap" }}
      >
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} variant="rounded" width={96} height={32} />
        ))}
      </Stack>
    );
  }

  if (error) return <ApiError error={error} onRetry={refetch} />;

  return (
    <Stack
      direction="row"
      spacing={1}
      className="overflow-x-auto rounded-lg border border-slate-200/80 bg-white p-2"
      sx={{ flexWrap: "nowrap" }}
      role="tablist"
      aria-label="Audit sections"
    >
      {data.map((s) => {
        const href = `/engagements/${engagementId}/sections/${s.slug}`;
        const selected = activeSlug === s.slug;
        return (
          <Button
            key={s.slug}
            component={Link}
            href={href}
            size="small"
            variant={selected ? "contained" : "text"}
            color={selected ? "primary" : "inherit"}
            className={selected ? "shrink-0" : "shrink-0 text-slate-700 hover:bg-slate-100"}
            role="tab"
            aria-selected={selected}
          >
            {s.label}
          </Button>
        );
      })}
    </Stack>
  );
}
