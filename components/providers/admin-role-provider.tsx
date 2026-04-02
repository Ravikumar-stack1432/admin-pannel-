"use client";

import * as React from "react";

import { hasPermission } from "@/lib/permissions";
import type { AdminRole, Permission } from "@/types";

interface AdminRoleContextValue {
  role: AdminRole;
  setRole: (role: AdminRole) => void;
  can: (permission: Permission) => boolean;
}

const AdminRoleContext = React.createContext<AdminRoleContextValue | undefined>(undefined);

const STORAGE_KEY = "freeted-admin-role";

export function AdminRoleProvider({ children }: { children: React.ReactNode }) {
  const [role, setRoleState] = React.useState<AdminRole>("Super Admin");

  React.useEffect(() => {
    const storedRole = window.localStorage.getItem(STORAGE_KEY) as AdminRole | null;
    if (storedRole) {
      setRoleState(storedRole);
    }
  }, []);

  const setRole = React.useCallback((nextRole: AdminRole) => {
    setRoleState(nextRole);
    window.localStorage.setItem(STORAGE_KEY, nextRole);
  }, []);

  const value = React.useMemo<AdminRoleContextValue>(
    () => ({
      role,
      setRole,
      can: (permission) => hasPermission(role, permission)
    }),
    [role, setRole]
  );

  return <AdminRoleContext.Provider value={value}>{children}</AdminRoleContext.Provider>;
}

export function useAdminRole() {
  const context = React.useContext(AdminRoleContext);
  if (!context) {
    throw new Error("useAdminRole must be used within AdminRoleProvider");
  }
  return context;
}

