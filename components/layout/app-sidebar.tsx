"use client";

import Link from "next/link";
import { ShieldEllipsis } from "lucide-react";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";

import { ADMIN_MENU } from "@/constants";
import { cn } from "@/lib/utils";

interface AppSidebarProps {
  collapsed: boolean;
  mobile?: boolean;
  onNavigate?: () => void;
}

export function AppSidebar({ collapsed, mobile = false, onNavigate }: AppSidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        "dashboard-dots flex h-full flex-col border-r border-border/60 bg-card/70 px-3 py-4 backdrop-blur-xl",
        collapsed ? "w-[92px]" : "w-72",
        mobile && "w-full max-w-80 rounded-r-[2rem] border-r"
      )}
    >
      <div className="mb-6 flex items-center gap-3 px-2">
        <div className="grid size-12 place-items-center rounded-2xl bg-primary/15 text-primary">
          <ShieldEllipsis className="size-6" />
        </div>
        {!collapsed && (
          <div>
            <p className="font-display text-lg font-semibold">Freeted Service</p>
            <p className="text-sm text-muted-foreground">Operations control center</p>
          </div>
        )}
      </div>

      <div className="space-y-5 overflow-y-auto pb-6">
        {ADMIN_MENU.map((section) => (
          <div key={section.section} className="space-y-2">
            {!collapsed && (
              <p className="px-3 text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                {section.section}
              </p>
            )}
            <div className="space-y-1">
              {section.items.map((item) => {
                const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
                const Icon = item.icon;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onNavigate}
                    className={cn(
                      "group relative flex items-center gap-3 overflow-hidden rounded-2xl border px-3 py-3 text-sm transition-all duration-200",
                      active
                        ? "border-primary/30 bg-primary/10 text-foreground shadow-lg"
                        : "border-transparent text-muted-foreground hover:border-border/80 hover:bg-background/70 hover:text-foreground"
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="sidebar-active-indicator"
                        className="absolute inset-y-2 left-1 w-1 rounded-full bg-primary"
                      />
                    )}
                    <div
                      className={cn(
                        "grid size-10 place-items-center rounded-xl transition-all",
                        active
                          ? "bg-primary/15 text-primary"
                          : "bg-secondary/70 text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary"
                      )}
                    >
                      <Icon className="size-5" />
                    </div>
                    {!collapsed && <span className="font-medium">{item.title}</span>}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}

