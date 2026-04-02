"use client";

import * as React from "react";
import Link from "next/link";
import type { ColumnDef } from "@tanstack/react-table";
import { BadgeIndianRupee, Repeat, ShieldCheck, UsersRound } from "lucide-react";

import { DataTable } from "@/components/shared/data-table";
import { FilterBar } from "@/components/shared/filter-bar";
import { PageHeader } from "@/components/shared/page-header";
import { customers } from "@/data";
import { formatCurrency, formatDateTime } from "@/lib/format";
import type { Customer } from "@/types";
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

export default function CustomersPage() {
  const [repeatFilter, setRepeatFilter] = React.useState("all");
  const [area, setArea] = React.useState("all");
  const [bookingBand, setBookingBand] = React.useState("all");

  const filteredCustomers = React.useMemo(
    () =>
      customers.filter((customer) => {
        const matchesRepeat =
          repeatFilter === "all" ||
          (repeatFilter === "repeat" && customer.repeatCustomer) ||
          (repeatFilter === "new" && !customer.repeatCustomer);

        const matchesArea = area === "all" || customer.area === area;
        const matchesBookingBand =
          bookingBand === "all" ||
          (bookingBand === "high" && customer.totalBookings >= 8) ||
          (bookingBand === "mid" && customer.totalBookings >= 4 && customer.totalBookings < 8) ||
          (bookingBand === "low" && customer.totalBookings < 4);

        return matchesRepeat && matchesArea && matchesBookingBand;
      }),
    [area, bookingBand, repeatFilter]
  );

  const columns = React.useMemo<ColumnDef<Customer>[]>(
    () => [
      {
        accessorKey: "name",
        header: "Customer",
        cell: ({ row }) => (
          <Link href={`/customers/${row.original.id}`} className="hover:underline">
            <p className="font-medium">{row.original.name}</p>
            <p className="text-xs text-muted-foreground">{row.original.id}</p>
          </Link>
        )
      },
      {
        accessorKey: "maskedPhone",
        header: "Masked phone",
        cell: ({ row }) => (
          <div>
            <p className="font-medium">{row.original.maskedPhone}</p>
            <p className="text-xs text-muted-foreground">Protected communication</p>
          </div>
        )
      },
      {
        accessorKey: "area",
        header: "Area",
        cell: ({ row }) => (
          <div>
            <p className="font-medium">{row.original.area}</p>
            <p className="text-xs text-muted-foreground">{row.original.city}</p>
          </div>
        )
      },
      {
        accessorKey: "totalBookings",
        header: "Bookings",
        cell: ({ row }) => row.original.totalBookings
      },
      {
        accessorKey: "totalSpend",
        header: "Total Spend",
        cell: ({ row }) => formatCurrency(row.original.totalSpend)
      },
      {
        accessorKey: "lastBookingDate",
        header: "Last Booking",
        cell: ({ row }) => formatDateTime(row.original.lastBookingDate)
      },
      {
        accessorKey: "repeatCustomer",
        header: "Repeat Tag",
        cell: ({ row }) => (row.original.repeatCustomer ? "Repeat customer" : "New customer")
      },
      {
        accessorKey: "cancellationCount",
        header: "Cancellations",
        cell: ({ row }) => row.original.cancellationCount
      },
      {
        id: "actions",
        header: "Actions",
        cell: ({ row }) => (
          <Button asChild variant="outline" size="sm">
            <Link href={`/customers/${row.original.id}`}>Open</Link>
          </Button>
        )
      }
    ],
    []
  );

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Customer Ops"
        title="Customers"
        description="View masked contact details, booking history, spend behavior, refunds, repeat patterns, and dispute signals for every customer profile."
        badge={`${filteredCustomers.length} customers`}
      />

      <div className="grid gap-4 md:grid-cols-3">
        {[
          { label: "Repeat customers", value: customers.filter((item) => item.repeatCustomer).length, icon: Repeat },
          { label: "Protected contacts", value: customers.length, icon: ShieldCheck },
          { label: "Total customer spend", value: formatCurrency(customers.reduce((sum, customer) => sum + customer.totalSpend, 0)), icon: BadgeIndianRupee }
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
        description="Filter by repeat status, area, or booking frequency to segment retention and support workload."
        actions={
          <Button
            variant="outline"
            onClick={() => {
              setRepeatFilter("all");
              setArea("all");
              setBookingBand("all");
            }}
          >
            Reset filters
          </Button>
        }
      >
        <FilterField label="Customer type">
          <select className={fieldClassName()} value={repeatFilter} onChange={(e) => setRepeatFilter(e.target.value)}>
            <option value="all">All customers</option>
            <option value="repeat">Repeat customers</option>
            <option value="new">New customers</option>
          </select>
        </FilterField>
        <FilterField label="Area">
          <select className={fieldClassName()} value={area} onChange={(e) => setArea(e.target.value)}>
            <option value="all">All areas</option>
            {[...new Set(customers.map((customer) => customer.area))].map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </FilterField>
        <FilterField label="Booking band">
          <select className={fieldClassName()} value={bookingBand} onChange={(e) => setBookingBand(e.target.value)}>
            <option value="all">All booking bands</option>
            <option value="high">High value (8+)</option>
            <option value="mid">Mid value (4-7)</option>
            <option value="low">Low value (&lt;4)</option>
          </select>
        </FilterField>
      </FilterBar>

      <DataTable
        columns={columns}
        data={filteredCustomers}
        searchPlaceholder="Search customer name, ID, phone mask, area"
        toolbar={
          <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            <span className="rounded-full border border-border/70 px-3 py-2">
              Repeat: {filteredCustomers.filter((customer) => customer.repeatCustomer).length}
            </span>
            <span className="rounded-full border border-border/70 px-3 py-2">
              Refund history: {filteredCustomers.filter((customer) => customer.refundHistory.length > 0).length}
            </span>
            <span className="rounded-full border border-border/70 px-3 py-2">
              Disputes: {filteredCustomers.filter((customer) => customer.disputeHistory.length > 0).length}
            </span>
          </div>
        }
      />
    </div>
  );
}

