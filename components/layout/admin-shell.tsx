"use client";

import * as React from "react";
import { X } from "lucide-react";

import { AppSidebar } from "@/components/layout/app-sidebar";
import { Topbar } from "@/components/layout/topbar";
import { PageTransition } from "@/components/shared/page-transition";
import { Button } from "@/components/ui/button";

export function AdminShell({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = React.useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = React.useState(false);

  return (
    <div className="min-h-screen lg:flex">
      <div className="fixed inset-y-0 left-0 z-20 hidden lg:block">
        <AppSidebar collapsed={collapsed} />
      </div>

      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-40 bg-slate-950/45 backdrop-blur-sm lg:hidden">
          <div className="flex h-full max-w-80 flex-col">
            <div className="flex items-center justify-end p-4">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setMobileSidebarOpen(false)}
                aria-label="Close sidebar"
              >
                <X className="size-4" />
              </Button>
            </div>
            <AppSidebar collapsed={false} mobile onNavigate={() => setMobileSidebarOpen(false)} />
          </div>
        </div>
      )}

      <div className={`flex min-h-screen flex-1 flex-col ${collapsed ? "lg:pl-[92px]" : "lg:pl-72"}`}>
        <Topbar
          collapsed={collapsed}
          onToggleSidebar={() => setCollapsed((value) => !value)}
          onOpenMobileSidebar={() => setMobileSidebarOpen(true)}
        />
        <main className="flex-1 p-4 md:p-6 lg:p-8">
          <PageTransition>{children}</PageTransition>
        </main>
      </div>
    </div>
  );
}

