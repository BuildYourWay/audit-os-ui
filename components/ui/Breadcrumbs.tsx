import * as React from "react";
import Link from "next/link";
import MuiBreadcrumbs from "@mui/material/Breadcrumbs";
import Typography from "@mui/material/Typography";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";

export type Crumb = { label: string; href?: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <MuiBreadcrumbs
      aria-label="Breadcrumb"
      separator={<ChevronRightRoundedIcon fontSize="inherit" className="text-slate-400" />}
      className="text-xs"
    >
      {items.map((item, i) => {
        const isLast = i === items.length - 1;
        if (!item.href || isLast) {
          return (
            <Typography
              key={`${item.label}-${i}`}
              variant="caption"
              className={isLast ? "text-slate-800" : "text-slate-500"}
              aria-current={isLast ? "page" : undefined}
            >
              {item.label}
            </Typography>
          );
        }
        return (
          <Link
            key={`${item.label}-${i}`}
            href={item.href}
            className="text-xs text-slate-500 hover:text-slate-800 hover:underline"
          >
            {item.label}
          </Link>
        );
      })}
    </MuiBreadcrumbs>
  );
}
