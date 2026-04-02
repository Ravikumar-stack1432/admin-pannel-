"use client";

import { ChevronDown } from "lucide-react";

import { useAdminRole } from "@/components/providers/admin-role-provider";
import { ADMIN_ROLES } from "@/constants";

export function RoleSelector() {
  const { role, setRole } = useAdminRole();

  return (
    <label className="relative hidden items-center md:flex">
      <select
        aria-label="Select admin role"
        className="h-10 appearance-none rounded-xl border border-border/70 bg-card/70 pl-4 pr-10 text-sm outline-none transition-all hover:border-primary/40 focus:border-primary/50"
        value={role}
        onChange={(event) => setRole(event.target.value as (typeof ADMIN_ROLES)[number])}
      >
        {ADMIN_ROLES.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3 size-4 text-muted-foreground" />
    </label>
  );
}

