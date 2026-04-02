"use client";

import type { ReactNode } from "react";
import { LockKeyhole } from "lucide-react";

import { useAdminRole } from "@/components/providers/admin-role-provider";
import type { Permission } from "@/types";

interface PermissionGateProps {
  permission: Permission;
  children: ReactNode;
  fallback?: ReactNode;
}

export function PermissionGate({ permission, children, fallback }: PermissionGateProps) {
  const { can, role } = useAdminRole();

  if (can(permission)) {
    return <>{children}</>;
  }

  if (fallback) {
    return <>{fallback}</>;
  }

  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-secondary/60 px-3 py-2 text-xs font-medium text-muted-foreground">
      <LockKeyhole className="size-3.5" />
      Restricted for {role}
    </div>
  );
}

