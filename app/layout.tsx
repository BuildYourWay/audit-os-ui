import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { MuiThemeRegistry } from "@/components/theme/MuiThemeRegistry";
import { AppShell } from "@/components/shell/AppShell";
import { WorkspaceProvider } from "@/lib/workspace-store";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "AuditFlow",
    template: "%s · AuditFlow",
  },
  description: "Audit execution workspace for Chartered Accountant firms.",
  applicationName: "AuditFlow",
};

export const viewport: Viewport = {
  themeColor: "#f8fafc",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full font-sans">
        <MuiThemeRegistry>
          <WorkspaceProvider>
            <AppShell>{children}</AppShell>
          </WorkspaceProvider>
        </MuiThemeRegistry>
      </body>
    </html>
  );
}
