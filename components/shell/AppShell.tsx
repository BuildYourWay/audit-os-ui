"use client";

import * as React from "react";
import Box from "@mui/material/Box";
import { TopNav } from "./TopNav";
import { SidebarNav, DRAWER_WIDTH } from "./SidebarNav";

export function AppShell({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = React.useState(false);

  return (
    <Box className="flex min-h-screen bg-slate-50">
      <TopNav onOpenNav={() => setMobileOpen(true)} />
      <SidebarNav mobileOpen={mobileOpen} onMobileClose={() => setMobileOpen(false)} />
      <Box
        component="main"
        className="min-h-screen min-w-0 flex-1"
        sx={{
          width: { sm: `calc(100% - ${DRAWER_WIDTH}px)` },
          pt: { xs: 7, sm: 8 },
        }}
      >
        <Box className="mx-auto w-full px-4 py-6 sm:px-6 lg:px-8">
          {children}
        </Box>
      </Box>
    </Box>
  );
}
