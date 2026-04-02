"use client";

import Link from "next/link";
import { BellRing, Menu, PanelLeftClose, Search, UserCircle2 } from "lucide-react";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { RoleSelector } from "@/components/shared/role-selector";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface TopbarProps {
  collapsed: boolean;
  onToggleSidebar: () => void;
  onOpenMobileSidebar: () => void;
}

export function Topbar({ collapsed, onToggleSidebar, onOpenMobileSidebar }: TopbarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-border/70 bg-background/70 backdrop-blur-2xl">
      <div className="flex flex-col gap-4 px-4 py-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Button variant="outline" size="icon" className="lg:hidden" onClick={onOpenMobileSidebar}>
              <Menu className="size-4" />
            </Button>
            <Button variant="outline" size="icon" className="hidden lg:inline-flex" onClick={onToggleSidebar}>
              <PanelLeftClose className={`size-4 transition-transform ${collapsed ? "rotate-180" : ""}`} />
            </Button>
            <div>
              <p className="font-display text-xl font-semibold">Freeted Service Admin</p>
              <p className="text-sm text-muted-foreground">
                Premium control room for bookings, workforce, and revenue.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <RoleSelector />
            <ThemeToggle />
            <Button asChild variant="outline" size="icon">
              <Link href="/notifications" aria-label="Notifications">
                <BellRing className="size-4" />
              </Link>
            </Button>
            <div className="hidden items-center gap-3 rounded-2xl border border-border/70 bg-card/70 px-3 py-2 md:flex">
              <div className="grid size-9 place-items-center rounded-xl bg-primary/10 text-primary">
                <UserCircle2 className="size-5" />
              </div>
              <div>
                <p className="text-sm font-medium">Naina Kapoor</p>
                <p className="text-xs text-muted-foreground">Super Admin Workspace</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <Breadcrumbs />
          <div className="relative w-full lg:w-[360px]">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input className="pl-10 pr-16" placeholder="Search jobs, workers, customers" />
            <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 rounded-md border border-border/70 px-2 py-0.5 text-[11px] text-muted-foreground">
              Ctrl K
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}

