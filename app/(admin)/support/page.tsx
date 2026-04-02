"use client";

import * as React from "react";
import Link from "next/link";
import type { ColumnDef } from "@tanstack/react-table";
import { LifeBuoy, MessageSquareWarning, ShieldQuestion, Siren } from "lucide-react";

import { complaints } from "@/data";
import { DataTable } from "@/components/shared/data-table";
import { FilterBar } from "@/components/shared/filter-bar";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { formatDateTime } from "@/lib/format";
import type { Complaint } from "@/types";

function FilterField({
  label,
  children
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="space-y-2">
      <span className="text-sm font-medium">{label}</span>
      {children}
    </label>
  );
}

function fieldClassName() {
  return "h-10 w-full rounded-xl border border-border/70 bg-background/70 px-3 text-sm outline-none transition-all focus:border-primary/40";
}

export default function SupportPage() {
  const [status, setStatus] = React.useState("all");
  const [priority, setPriority] = React.useState("all");
  const [owner, setOwner] = React.useState("all");

  const filteredComplaints = React.useMemo(
    () =>
      complaints.filter((complaint) => {
        const matchesStatus = status === "all" || complaint.status === status;
        const matchesPriority = priority === "all" || complaint.priority === priority;
        const matchesOwner = owner === "all" || complaint.owner === owner;
        return matchesStatus && matchesPriority && matchesOwner;
      }),
    [owner, priority, status]
  );

  const columns = React.useMemo<ColumnDef<Complaint>[]>(
    () => [
      {
        accessorKey: "id",
        header: "Complaint",
        cell: ({ row }) => (
          <div>
            <p className="font-medium">{row.original.id}</p>
            {row.original.jobId ? (
              <Link href={`/bookings/${row.original.jobId}`} className="text-xs text-primary hover:underline">
                {row.original.jobId}
              </Link>
            ) : null}
          </div>
        )
      },
      {
        accessorKey: "category",
        header: "Category"
      },
      {
        accessorKey: "summary",
        header: "Summary",
        cell: ({ row }) => <p className="max-w-[280px] text-sm text-muted-foreground">{row.original.summary}</p>
      },
      {
        accessorKey: "priority",
        header: "Priority",
        cell: ({ row }) => <span className="font-medium">{row.original.priority}</span>
      },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => (
          <StatusBadge
            status={
              row.original.status === "Escalated"
                ? "Cancelled"
                : row.original.status === "Open"
                  ? "Pending"
                  : row.original.status === "In Review"
                    ? "Assigned"
                    : "Completed"
            }
          />
        )
      },
      {
        accessorKey: "owner",
        header: "Owner"
      },
      {
        accessorKey: "resolutionETA",
        header: "Resolution ETA",
        cell: ({ row }) => formatDateTime(row.original.resolutionETA)
      }
    ],
    []
  );

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Support"
        title="Complaints & Support"
        description="Track open issues, SLA-sensitive complaints, dispute themes, and internal support ownership with clear operational context."
        badge={`${filteredComplaints.length} tickets`}
      />

      <div className="grid gap-4 md:grid-cols-4">
        {[
          { label: "Open tickets", value: complaints.filter((item) => item.status === "Open").length, icon: LifeBuoy },
          { label: "Escalated", value: complaints.filter((item) => item.status === "Escalated").length, icon: Siren },
          { label: "In review", value: complaints.filter((item) => item.status === "In Review").length, icon: ShieldQuestion },
          { label: "Resolved", value: complaints.filter((item) => item.status === "Resolved").length, icon: MessageSquareWarning }
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="rounded-[1.4rem] border border-border/70 bg-card/70 p-5 shadow-soft-xl">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm text-muted-foreground">{item.label}</p>
                  <p className="mt-3 font-display text-3xl font-semibold">{item.value}</p>
                </div>
                <div className="grid size-12 place-items-center rounded-2xl bg-primary/10 text-primary">
                  <Icon className="size-5" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <FilterBar
        description="Filter by complaint status, severity, or support owner."
        actions={
          <Button
            variant="outline"
            onClick={() => {
              setStatus("all");
              setPriority("all");
              setOwner("all");
            }}
          >
            Reset filters
          </Button>
        }
      >
        <FilterField label="Status">
          <select className={fieldClassName()} value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="all">All statuses</option>
            {[...new Set(complaints.map((complaint) => complaint.status))].map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </FilterField>
        <FilterField label="Priority">
          <select className={fieldClassName()} value={priority} onChange={(e) => setPriority(e.target.value)}>
            <option value="all">All priorities</option>
            {[...new Set(complaints.map((complaint) => complaint.priority))].map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </FilterField>
        <FilterField label="Owner">
          <select className={fieldClassName()} value={owner} onChange={(e) => setOwner(e.target.value)}>
            <option value="all">All owners</option>
            {[...new Set(complaints.map((complaint) => complaint.owner))].map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </FilterField>
      </FilterBar>

      <DataTable
        columns={columns}
        data={filteredComplaints}
        searchPlaceholder="Search complaint ID, job, category, owner"
        toolbar={
          <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            <span className="rounded-full border border-border/70 px-3 py-2">
              High/Critical:{" "}
              {filteredComplaints.filter((complaint) => complaint.priority === "High" || complaint.priority === "Critical").length}
            </span>
          </div>
        }
      />
    </div>
  );
}

