"use client";

import { LockKeyhole, ShieldCheck, Users2 } from "lucide-react";

import { useAdminRole } from "@/components/providers/admin-role-provider";
import { ADMIN_ROLES, PERMISSIONS_BY_ROLE } from "@/constants";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const sampleActions = [
  { label: "Assign worker", permission: "assign_worker" as const },
  { label: "Process refund", permission: "process_refund" as const },
  { label: "Export reports", permission: "export_reports" as const },
  { label: "Manage roles", permission: "manage_roles" as const }
];

export default function RolesPage() {
  const { role, can } = useAdminRole();

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Access Control"
        title="Admin Roles & Permissions"
        description="Role-aware UI states demonstrate how actions appear, hide, or disable depending on the operator’s responsibility."
        badge={`Current role: ${role}`}
      />

      <div className="grid gap-4 xl:grid-cols-[0.9fr_1.1fr]">
        <Card>
          <CardHeader>
            <CardTitle>Current Role Simulation</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-[1.2rem] border border-primary/20 bg-primary/5 p-4">
              <p className="font-medium">{role}</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Change the current role from the top navigation selector to preview permission-based UI states across the product.
              </p>
            </div>

            <div className="space-y-3">
              {sampleActions.map((action) => (
                <div key={action.permission} className="flex items-center justify-between rounded-[1.1rem] border border-border/70 bg-background/50 p-4">
                  <p className="font-medium">{action.label}</p>
                  {can(action.permission) ? (
                    <Button size="sm">{action.label}</Button>
                  ) : (
                    <div className="inline-flex items-center gap-2 rounded-full border border-border/70 px-3 py-2 text-xs text-muted-foreground">
                      <LockKeyhole className="size-3.5" />
                      Hidden / disabled
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Permission Matrix</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {ADMIN_ROLES.map((adminRole) => (
              <div key={adminRole} className="rounded-[1.2rem] border border-border/70 bg-background/50 p-4">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="size-4 text-primary" />
                  <p className="font-medium">{adminRole}</p>
                </div>
                <p className="mt-3 text-sm text-muted-foreground">
                  {PERMISSIONS_BY_ROLE[adminRole].length} permissions enabled
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {PERMISSIONS_BY_ROLE[adminRole].map((permission) => (
                    <span key={permission} className="rounded-full border border-border/70 px-3 py-1 text-xs">
                      {permission}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Role Behavior Examples</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-3">
          <div className="rounded-[1.1rem] border border-border/70 bg-background/50 p-4">
            <div className="flex items-center gap-2">
              <Users2 className="size-4 text-primary" />
              <p className="font-medium">Dispatcher</p>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              Can assign, reassign, and update live jobs, but cannot refund or change roles.
            </p>
          </div>
          <div className="rounded-[1.1rem] border border-border/70 bg-background/50 p-4">
            <div className="flex items-center gap-2">
              <Users2 className="size-4 text-primary" />
              <p className="font-medium">Finance Manager</p>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              Can review collections, settlements, and refunds, while booking-assignment controls remain unavailable.
            </p>
          </div>
          <div className="rounded-[1.1rem] border border-border/70 bg-background/50 p-4">
            <div className="flex items-center gap-2">
              <Users2 className="size-4 text-primary" />
              <p className="font-medium">Read-only Analyst</p>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              Has visibility into dashboards and reports without mutation actions across bookings, support, or finance.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
