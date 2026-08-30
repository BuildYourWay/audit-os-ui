import * as React from "react";
import Card, { type CardProps } from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

export type SectionCardProps = {
  title?: React.ReactNode;
  description?: React.ReactNode;
  actions?: React.ReactNode;
  children: React.ReactNode;
  dense?: boolean;
  className?: string;
  cardProps?: Omit<CardProps, "children">;
};

export function SectionCard({
  title,
  description,
  actions,
  children,
  dense = false,
  className,
  cardProps,
}: SectionCardProps) {
  const { className: cardPropsClassName, ...restCardProps } = cardProps ?? {};
  const mergedClassName = [className, cardPropsClassName].filter(Boolean).join(" ") || undefined;
  return (
    <Card className={mergedClassName} {...restCardProps}>
      <CardContent className={dense ? "space-y-2 py-4" : "space-y-3"}>
        {(title || actions || description) && (
          <>
            <Stack
              direction="row"
              spacing={1}
              useFlexGap
              sx={{
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
              }}
            >
              <div className="min-w-0">
                {title ? (
                  <Typography variant="subtitle1" className="font-semibold text-slate-900">
                    {title}
                  </Typography>
                ) : null}
                {description ? (
                  <Typography variant="body2" className="text-slate-600">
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
            <Divider />
          </>
        )}
        {children}
      </CardContent>
    </Card>
  );
}
