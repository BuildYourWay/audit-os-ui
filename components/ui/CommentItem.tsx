import * as React from "react";
import Avatar from "@mui/material/Avatar";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

export type CommentItemProps = {
  author: string;
  when: string;
  body: React.ReactNode;
};

function initials(name: string) {
  return name
    .split(/\s+/)
    .map((p) => p[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function CommentItem({ author, when, body }: CommentItemProps) {
  return (
    <Stack direction="row" spacing={1.5} className="py-2" sx={{ alignItems: "flex-start" }}>
      <Avatar className="mt-0.5 h-7 w-7 bg-slate-100 text-[11px] font-semibold text-slate-700">
        {initials(author)}
      </Avatar>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-baseline gap-x-2">
          <Typography variant="subtitle2" className="text-slate-900">
            {author}
          </Typography>
          <Typography variant="caption" className="text-slate-500">
            {when}
          </Typography>
        </div>
        <Typography variant="body2" className="mt-0.5 text-slate-700">
          {body}
        </Typography>
      </div>
    </Stack>
  );
}
