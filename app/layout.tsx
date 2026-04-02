import type { ReactNode } from "react";
import type { Metadata } from "next";

import "@/app/globals.css";

import { AdminRoleProvider } from "@/components/providers/admin-role-provider";
import { ThemeProvider } from "@/components/providers/theme-provider";

export const metadata: Metadata = {
  title: "Freeted Service Admin",
  description: "Premium operations control center for Freeted Service home services."
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <AdminRoleProvider>{children}</AdminRoleProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
