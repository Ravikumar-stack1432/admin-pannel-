"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { usePathname } from "next/navigation";

import { ADMIN_MENU } from "@/constants";
import { slugToLabel } from "@/lib/utils";

const routeLabelMap = Object.fromEntries(
  ADMIN_MENU.flatMap((section) => section.items.map((item) => [item.href.replace("/", ""), item.title]))
);

export function Breadcrumbs() {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);

  const items = segments.map((segment, index) => {
    const href = `/${segments.slice(0, index + 1).join("/")}`;
    const label = routeLabelMap[segment] ?? slugToLabel(segment);
    return { href, label };
  });

  return (
    <nav className="flex items-center gap-1 text-sm text-muted-foreground">
      <Link href="/dashboard" className="transition-colors hover:text-foreground">
        Operations
      </Link>
      {items.map((item) => (
        <span key={item.href} className="flex items-center gap-1">
          <ChevronRight className="size-4" />
          <Link
            href={item.href}
            className="max-w-[180px] truncate transition-colors hover:text-foreground"
          >
            {item.label}
          </Link>
        </span>
      ))}
    </nav>
  );
}

