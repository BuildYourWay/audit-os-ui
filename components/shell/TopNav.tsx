"use client";

import * as React from "react";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import IconButton from "@mui/material/IconButton";
import Avatar from "@mui/material/Avatar";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import NotificationsNoneRoundedIcon from "@mui/icons-material/NotificationsNoneRounded";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import { DRAWER_WIDTH } from "./SidebarNav";

export function TopNav({ onOpenNav }: { onOpenNav?: () => void }) {
  return (
    <AppBar
      position="fixed"
      color="inherit"
      elevation={0}
      className="border-b border-slate-200/80"
      sx={{ width: { sm: `calc(100% - ${DRAWER_WIDTH}px)` }, ml: { sm: `${DRAWER_WIDTH}px` } }}
    >
      <Toolbar className="min-h-14 gap-3 px-3 sm:gap-4 sm:px-4" variant="dense">
        <IconButton
          color="inherit"
          edge="start"
          onClick={onOpenNav}
          className="text-slate-700 sm:hidden"
          aria-label="open navigation"
        >
          <MenuRoundedIcon />
        </IconButton>
        <Typography
          variant="h6"
          component="div"
          className="font-semibold tracking-tight text-slate-900 sm:hidden"
        >
          AuditFlow
        </Typography>
        <TextField
          size="small"
          placeholder="Search engagements, clients, documents…"
          aria-label="Search AuditFlow"
          className="hidden min-w-0 flex-1 sm:flex sm:max-w-xl"
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchRoundedIcon fontSize="small" className="text-slate-400" />
                </InputAdornment>
              ),
            },
          }}
        />
        <TextField
          size="small"
          placeholder="Search…"
          aria-label="Search AuditFlow"
          className="min-w-0 flex-1 sm:hidden"
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchRoundedIcon fontSize="small" className="text-slate-400" />
                </InputAdornment>
              ),
            },
          }}
        />
        <IconButton size="small" aria-label="notifications" className="ml-auto text-slate-600">
          <NotificationsNoneRoundedIcon />
        </IconButton>
        <Avatar className="h-8 w-8 bg-slate-200 text-xs font-semibold text-slate-700">AF</Avatar>
      </Toolbar>
    </AppBar>
  );
}
