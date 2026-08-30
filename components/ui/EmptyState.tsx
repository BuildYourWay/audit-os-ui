import * as React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

export type EmptyStateProps = {
  title: string;
  description?: React.ReactNode;
  action?: React.ReactNode;
  icon?: React.ReactNode;
};

export function EmptyState({ title, description, action, icon }: EmptyStateProps) {
  return (
    <Box className="flex flex-col items-start gap-2 rounded-lg border border-dashed border-slate-200 bg-slate-50/50 px-4 py-6 text-left sm:items-center sm:text-center">
      {icon ? <div className="text-slate-400">{icon}</div> : null}
      <Typography variant="subtitle2" className="text-slate-800">
        {title}
      </Typography>
      {description ? (
        <Typography variant="body2" className="max-w-md text-slate-600">
          {description}
        </Typography>
      ) : null}
      {action ? <div className="mt-1">{action}</div> : null}
    </Box>
  );
}
