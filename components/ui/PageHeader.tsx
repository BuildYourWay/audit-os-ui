import * as React from "react";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

export type PageHeaderProps = {
  title: string;
  description?: React.ReactNode;
  actions?: React.ReactNode;
  eyebrow?: React.ReactNode;
};

export function PageHeader({ title, description, actions, eyebrow }: PageHeaderProps) {
  return (
    <Stack
      direction={{ xs: "column", md: "row" }}
      spacing={2}
      className="mb-1"
      sx={{ alignItems: { xs: "flex-start", md: "flex-end" }, justifyContent: "space-between" }}
    >
      <div className="min-w-0">
        {eyebrow ? (
          <Typography variant="overline" className="block text-slate-500">
            {eyebrow}
          </Typography>
        ) : null}
        <Typography variant="h5" component="h1" className="text-slate-900">
          {title}
        </Typography>
        {description ? (
          <Typography variant="body2" className="mt-0.5 text-slate-600">
            {description}
          </Typography>
        ) : null}
      </div>
      {actions ? (
        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: "wrap" }}>
          {actions}
        </Stack>
      ) : null}
    </Stack>
  );
}
