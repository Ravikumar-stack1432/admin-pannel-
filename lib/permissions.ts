import { PERMISSIONS_BY_ROLE } from "@/constants";
import type { AdminRole, Permission } from "@/types";

export function hasPermission(role: AdminRole, permission: Permission) {
  return PERMISSIONS_BY_ROLE[role].includes(permission);
}
