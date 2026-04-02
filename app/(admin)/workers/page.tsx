"use client";

import * as React from "react";
import Link from "next/link";
import type { ColumnDef } from "@tanstack/react-table";
import { BadgeCheck, LocateFixed, Wallet, Wrench } from "lucide-react";

import { DataTable } from "@/components/shared/data-table";
import { FilterBar } from "@/components/shared/filter-bar";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { workers } from "@/data";
import { formatCurrency, formatDateTime } from "@/lib/format";
import type { Worker } from "@/types";
import { Button } from "@/components/ui/button";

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

export default function WorkersPage() {
  const [category, setCategory] = React.useState("all");
  const [availability, setAvailability] = React.useState("all");
  const [duty, setDuty] = React.useState("all");
  const [verification, setVerification] = React.useState("all");
  const [area, setArea] = React.useState("all");

  const filteredWorkers = React.useMemo(
    () =>
      workers.filter((worker) => {
        const matchesCategory = category === "all" || worker.serviceCategories.includes(category as never);
        const matchesAvailability = availability === "all" || worker.availabilityStatus === availability;
        const matchesDuty = duty === "all" || worker.dutyStatus === duty;
        const matchesVerification = verification === "all" || worker.verificationStatus === verification;
        const matchesArea = area === "all" || worker.currentArea === area;

        return matchesCategory && matchesAvailability && matchesDuty && matchesVerification && matchesArea;
      }),
    [area, availability, category, duty, verification]
  );

  const columns = React.useMemo<ColumnDef<Worker>[]>(
    () => [
      {
        accessorKey: "id",
        header: "Worker",
        cell: ({ row }) => (
          <Link href={`/workers/${row.original.id}`} className="flex items-center gap-3">
            <div className={`grid size-11 place-items-center rounded-2xl bg-gradient-to-br text-sm font-semibold text-white ${row.original.profileColor}`}>
              {row.original.name
                .split(" ")
                .map((part) => part[0])
                .join("")
                .slice(0, 2)}
            </div>
            <div>
              <p className="font-medium">{row.original.name}</p>
              <p className="text-xs text-muted-foreground">{row.original.id}</p>
            </div>
          </Link>
        )
      },
      {
        accessorKey: "serviceCategories",
        header: "Skills",
        cell: ({ row }) => (
          <div>
            <p className="font-medium">{row.original.serviceCategories.join(", ")}</p>
            <p className="text-xs text-muted-foreground">{row.original.skills.slice(0, 2).join(", ")}</p>
          </div>
        )
      },
      {
        accessorKey: "rating",
        header: "Rating",
        cell: ({ row }) => row.original.rating.toFixed(1)
      },
      {
        accessorKey: "totalJobs",
        header: "Jobs",
        cell: ({ row }) => (
          <div>
            <p className="font-medium">{row.original.totalJobs}</p>
            <p className="text-xs text-muted-foreground">
              {row.original.completedJobs} done · {row.original.cancelledJobs} cancelled
            </p>
          </div>
        )
      },
      {
        accessorKey: "availabilityStatus",
        header: "Status",
        cell: ({ row }) => (
          <div className="space-y-2">
            <StatusBadge status={row.original.availabilityStatus} />
            <p className="text-xs text-muted-foreground">{row.original.dutyStatus}</p>
          </div>
        )
      },
      {
        accessorKey: "currentArea",
        header: "Current Area",
        cell: ({ row }) => (
          <div>
            <p className="font-medium">{row.original.currentArea}</p>
            <p className="text-xs text-muted-foreground">{formatDateTime(row.original.lastLocationUpdate)}</p>
          </div>
        )
      },
      {
        accessorKey: "walletBalance",
        header: "Wallet / Payout",
        cell: ({ row }) => formatCurrency(row.original.walletBalance)
      },
      {
        accessorKey: "verificationStatus",
        header: "Verification",
        cell: ({ row }) => (
          <span className="text-sm font-medium">{row.original.verificationStatus}</span>
        )
      },
      {
        id: "actions",
        header: "Actions",
        cell: ({ row }) => (
          <Button asChild variant="outline" size="sm">
            <Link href={`/workers/${row.original.id}`}>Open</Link>
          </Button>
        )
      }
    ],
    []
  );

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Workforce"
        title="Workers"
        description="Monitor skills, field availability, performance, payouts, verification state, and live location freshness for every service provider."
        badge={`${filteredWorkers.length} worker profiles`}
      />

      <FilterBar
        description="Filter workers by service category, live availability, duty state, verification health, or current area."
        actions={
          <Button
            variant="outline"
            onClick={() => {
              setCategory("all");
              setAvailability("all");
              setDuty("all");
              setVerification("all");
              setArea("all");
            }}
          >
            Reset filters
          </Button>
        }
      >
        <FilterField label="Service category">
          <select className={fieldClassName()} value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="all">All categories</option>
            {[...new Set(workers.flatMap((worker) => worker.serviceCategories))].map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </FilterField>
        <FilterField label="Availability">
          <select className={fieldClassName()} value={availability} onChange={(e) => setAvailability(e.target.value)}>
            <option value="all">All workers</option>
            <option value="Online">Online</option>
            <option value="Offline">Offline</option>
          </select>
        </FilterField>
        <FilterField label="Duty state">
          <select className={fieldClassName()} value={duty} onChange={(e) => setDuty(e.target.value)}>
            <option value="all">All duty states</option>
            <option value="On Duty">On Duty</option>
            <option value="Off Duty">Off Duty</option>
          </select>
        </FilterField>
        <FilterField label="Verification">
          <select className={fieldClassName()} value={verification} onChange={(e) => setVerification(e.target.value)}>
            <option value="all">All verification states</option>
            {[...new Set(workers.map((worker) => worker.verificationStatus))].map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </FilterField>
        <FilterField label="Current area">
          <select className={fieldClassName()} value={area} onChange={(e) => setArea(e.target.value)}>
            <option value="all">All areas</option>
            {[...new Set(workers.map((worker) => worker.currentArea))].map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </FilterField>
      </FilterBar>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          {
            label: "Verified workforce",
            value: workers.filter((worker) => worker.verificationStatus === "Verified").length,
            icon: BadgeCheck
          },
          {
            label: "On-duty coverage",
            value: workers.filter((worker) => worker.dutyStatus === "On Duty").length,
            icon: LocateFixed
          },
          {
            label: "Total wallet balance",
            value: formatCurrency(workers.reduce((sum, worker) => sum + worker.walletBalance, 0)),
            icon: Wallet
          }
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

      <DataTable
        columns={columns}
        data={filteredWorkers}
        searchPlaceholder="Search worker name, ID, skill, area"
        toolbar={
          <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            <span className="rounded-full border border-border/70 px-3 py-2">
              Online: {filteredWorkers.filter((worker) => worker.availabilityStatus === "Online").length}
            </span>
            <span className="rounded-full border border-border/70 px-3 py-2">
              On duty: {filteredWorkers.filter((worker) => worker.dutyStatus === "On Duty").length}
            </span>
            <span className="rounded-full border border-border/70 px-3 py-2">
              Multi-skill: {filteredWorkers.filter((worker) => worker.serviceCategories.length > 1).length}
            </span>
          </div>
        }
      />
    </div>
  );
}

