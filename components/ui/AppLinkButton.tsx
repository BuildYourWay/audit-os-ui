"use client";

import * as React from "react";
import Link from "next/link";
import Button, { type ButtonProps } from "@mui/material/Button";

export type AppLinkButtonProps = Omit<ButtonProps<typeof Link>, "component" | "href"> & {
  href: string;
};

export function AppLinkButton({ href, ...props }: AppLinkButtonProps) {
  return <Button component={Link} href={href} {...props} />;
}
