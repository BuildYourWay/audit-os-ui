"use client";

import * as React from "react";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import Skeleton from "@mui/material/Skeleton";
import Stack from "@mui/material/Stack";
import { EmptyState } from "@/components/ui/EmptyState";
import { ApiError } from "@/components/ui/ApiError";
import { useMissingDocuments } from "@/features/documents/hooks/useMissingDocuments";

export function MissingDocumentsList({ clientFilter }: { clientFilter?: string } = {}) {
  const { data, loading, error, refetch } = useMissingDocuments(clientFilter);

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
    return <EmptyState title="All documents received" description="Nothing outstanding right now." />;
  }

  return (
    <List dense disablePadding>
      {data.map((d) => (
        <ListItem key={d.id} disablePadding className="py-2">
          <ListItemText
            primary={<span className="text-sm font-medium text-slate-900">{d.document}</span>}
            secondary={
              <span className="text-slate-600">
                {d.clientName} · Requested {d.requestedOn}
              </span>
            }
          />
        </ListItem>
      ))}
    </List>
  );
}
