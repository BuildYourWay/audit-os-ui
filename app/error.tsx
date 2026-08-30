"use client";

import * as React from "react";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { SectionCard } from "@/components/ui/SectionCard";

export default function AppError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  React.useEffect(() => {
    if (process.env.NODE_ENV !== "production") {
      console.error("[AuditFlow] route error:", error);
    }
  }, [error]);

  return (
    <Stack spacing={3}>
      <SectionCard
        title="Something went wrong"
        description="We couldn't render this page. Try again, or head back to the dashboard."
      >
        <Typography variant="body2" className="font-mono text-xs text-slate-600">
          {error.digest ? `Reference: ${error.digest}` : error.message}
        </Typography>
        <div className="flex flex-wrap gap-2 pt-1">
          <Button variant="contained" onClick={() => reset()}>
            Try again
          </Button>
          <Button variant="outlined" href="/dashboard" component="a">
            Go to dashboard
          </Button>
        </div>
      </SectionCard>
    </Stack>
  );
}
