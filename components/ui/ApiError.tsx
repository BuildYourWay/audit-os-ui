"use client";

import * as React from "react";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";

export function ApiError({
  error,
  onRetry,
  className,
}: {
  error: Error;
  onRetry?: () => void;
  className?: string;
}) {
  return (
    <Alert
      severity="error"
      variant="outlined"
      className={`rounded-lg ${className ?? ""}`.trim()}
      action={
        onRetry ? (
          <Button
            size="small"
            color="inherit"
            startIcon={<RefreshRoundedIcon fontSize="small" />}
            onClick={onRetry}
          >
            Retry
          </Button>
        ) : undefined
      }
    >
      Couldn’t load this section
      {error.message ? <span className="ml-1 text-slate-600">— {error.message}</span> : null}
    </Alert>
  );
}
