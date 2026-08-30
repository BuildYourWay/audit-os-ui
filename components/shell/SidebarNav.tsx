"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import DashboardRoundedIcon from "@mui/icons-material/DashboardRounded";
import BusinessRoundedIcon from "@mui/icons-material/BusinessRounded";
import AssignmentTurnedInRoundedIcon from "@mui/icons-material/AssignmentTurnedInRounded";
import DescriptionRoundedIcon from "@mui/icons-material/DescriptionRounded";
import RateReviewRoundedIcon from "@mui/icons-material/RateReviewRounded";
import SettingsRoundedIcon from "@mui/icons-material/SettingsRounded";

export const DRAWER_WIDTH = 260;

const items: { label: string; href: string; icon: React.ReactNode }[] = [
  { label: "Dashboard", href: "/dashboard", icon: <DashboardRoundedIcon fontSize="small" /> },
  { label: "Clients", href: "/clients", icon: <BusinessRoundedIcon fontSize="small" /> },
  {
    label: "Engagements",
    href: "/engagements",
    icon: <AssignmentTurnedInRoundedIcon fontSize="small" />,
  },
  { label: "Documents", href: "/documents", icon: <DescriptionRoundedIcon fontSize="small" /> },
  { label: "Reviews", href: "/reviews", icon: <RateReviewRoundedIcon fontSize="small" /> },
  { label: "Settings", href: "/settings", icon: <SettingsRoundedIcon fontSize="small" /> },
];

function pathMatches(pathname: string, href: string) {
  if (href === "/dashboard") return pathname === "/dashboard";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SidebarNav({
  mobileOpen,
  onMobileClose,
}: {
  mobileOpen: boolean;
  onMobileClose: () => void;
}) {
  const pathname = usePathname();

  const drawer = (
    <div className="flex h-full flex-col" onClick={onMobileClose}>
      <Toolbar className="min-h-14 items-center justify-start px-4">
        <Typography variant="h6" className="font-semibold tracking-tight text-slate-900">
          AuditFlow
        </Typography>
      </Toolbar>
      <List className="flex-1 px-2 py-2" dense disablePadding>
        {items.map((item) => {
          const selected = pathMatches(pathname, item.href);
          return (
            <ListItemButton
              key={item.href}
              component={Link}
              href={item.href}
              selected={selected}
              className="mb-0.5 rounded-lg"
            >
              <ListItemIcon className="min-w-9 text-slate-500">{item.icon}</ListItemIcon>
              <ListItemText
                primary={item.label}
                slotProps={{
                  primary: { className: "text-sm font-medium" },
                }}
              />
            </ListItemButton>
          );
        })}
      </List>
      <Box className="border-t border-slate-200/80 px-4 py-3">
        <Typography variant="caption" className="text-slate-500">
          Workspace · FY 2025–26
        </Typography>
      </Box>
    </div>
  );

  return (
    <Box component="nav" sx={{ width: { sm: DRAWER_WIDTH }, flexShrink: { sm: 0 } }}>
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={onMobileClose}
        ModalProps={{ keepMounted: true }}
        sx={{ display: { xs: "block", sm: "none" }, "& .MuiDrawer-paper": { width: DRAWER_WIDTH } }}
      >
        {drawer}
      </Drawer>
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: "none", sm: "block" },
          "& .MuiDrawer-paper": { width: DRAWER_WIDTH, boxSizing: "border-box" },
        }}
        open
      >
        {drawer}
      </Drawer>
    </Box>
  );
}
