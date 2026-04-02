"use client";

import * as React from "react";
import Link from "next/link";
import type { ColumnDef } from "@tanstack/react-table";
import { CreditCard, Landmark, RefreshCcw, Wallet } from "lucide-react";

import { DataTable } from "@/components/shared/data-table";
import { FilterBar } from "@/components/shared/filter-bar";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { bookings, payments, workers } from "@/data";
import { formatCurrency, formatDateTime } from "@/lib/format";
import type { Payment } from "@/types";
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

export default function PaymentsPage() {
  const [status, setStatus] = React.useState("all");
  const [settlement, setSettlement] = React.useState("all");
  const [method, setMethod] = React.useState("all");
  const [worker, setWorker] = React.useState("all");

  const filteredPayments = React.useMemo(
    () =>
      payments.filter((payment) => {
        const matchesStatus = status === "all" || payment.status === status;
        const matchesSettlement = settlement === "all" || payment.settlementStatus === settlement;
        const matchesMethod = method === "all" || payment.method === method;
        const matchesWorker = worker === "all" || payment.workerId === worker;
        return matchesStatus && matchesSettlement && matchesMethod && matchesWorker;
      }),
    [method, settlement, status, worker]
  );

  const columns = React.useMemo<ColumnDef<Payment>[]>(
    () => [
      {
        accessorKey: "id",
        header: "Payment",
        cell: ({ row }) => (
          <div>
            <p className="font-medium">{row.original.id}</p>
            <Link href={`/bookings/${row.original.jobId}`} className="text-xs text-primary hover:underline">
              {row.original.jobId}
            </Link>
          </div>
        )
      },
      {
        accessorKey: "bookingId",
        header: "Booking",
        cell: ({ row }) => {
          const booking = bookings.find((item) => item.id === row.original.bookingId);
          return (
            <div>
              <p className="font-medium">{booking?.customerName ?? row.original.customerId}</p>
              <p className="text-xs text-muted-foreground">{booking?.service}</p>
            </div>
          );
        }
      },
      {
        accessorKey: "workerId",
        header: "Worker",
        cell: ({ row }) => workers.find((item) => item.id === row.original.workerId)?.name ?? "Unassigned"
      },
      {
        accessorKey: "amount",
        header: "Collected",
        cell: ({ row }) => formatCurrency(row.original.amount)
      },
      {
        accessorKey: "platformFee",
        header: "Platform Fee",
        cell: ({ row }) => formatCurrency(row.original.platformFee)
      },
      {
        accessorKey: "workerPayout",
        header: "Worker Payout",
        cell: ({ row }) => formatCurrency(row.original.workerPayout)
      },
      {
        accessorKey: "method",
        header: "Method"
      },
      {
        accessorKey: "status",
        header: "Payment Status",
        cell: ({ row }) => <StatusBadge status={row.original.status} />
      },
      {
        accessorKey: "settlementStatus",
        header: "Settlement",
        cell: ({ row }) => <span className="font-medium">{row.original.settlementStatus}</span>
      },
      {
        accessorKey: "refundAmount",
        header: "Refund",
        cell: ({ row }) => (row.original.refundAmount ? formatCurrency(row.original.refundAmount) : "—")
      },
      {
        accessorKey: "paidAt",
        header: "Paid At",
        cell: ({ row }) => formatDateTime(row.original.paidAt)
      }
    ],
    []
  );

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Finance"
        title="Payments"
        description="Finance-style visibility into customer collections, worker payouts, pending settlements, refund flow, and reconciliation readiness."
        badge={`${filteredPayments.length} transactions`}
      />

      <div className="grid gap-4 md:grid-cols-4">
        {[
          {
            label: "Collected revenue",
            value: formatCurrency(payments.reduce((sum, payment) => sum + payment.amount, 0)),
            icon: CreditCard
          },
          {
            label: "Pending settlement",
            value: formatCurrency(
              payments
                .filter((payment) => payment.settlementStatus === "Pending Settlement")
                .reduce((sum, payment) => sum + payment.workerPayout, 0)
            ),
            icon: Landmark
          },
          {
            label: "Payment pending",
            value: formatCurrency(
              payments
                .filter((payment) => payment.status === "Payment Pending")
                .reduce((sum, payment) => sum + payment.amount, 0)
            ),
            icon: Wallet
          },
          {
            label: "Refunded total",
            value: formatCurrency(payments.reduce((sum, payment) => sum + payment.refundAmount, 0)),
            icon: RefreshCcw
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

      <FilterBar
        description="Slice transactions by payment status, settlement state, payment rail, or assigned worker."
        actions={
          <Button
            variant="outline"
            onClick={() => {
              setStatus("all");
              setSettlement("all");
              setMethod("all");
              setWorker("all");
            }}
          >
            Reset filters
          </Button>
        }
      >
        <FilterField label="Payment status">
          <select className={fieldClassName()} value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="all">All payment states</option>
            {[...new Set(payments.map((payment) => payment.status))].map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </FilterField>
        <FilterField label="Settlement status">
          <select className={fieldClassName()} value={settlement} onChange={(e) => setSettlement(e.target.value)}>
            <option value="all">All settlement states</option>
            {[...new Set(payments.map((payment) => payment.settlementStatus))].map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </FilterField>
        <FilterField label="Payment method">
          <select className={fieldClassName()} value={method} onChange={(e) => setMethod(e.target.value)}>
            <option value="all">All methods</option>
            {[...new Set(payments.map((payment) => payment.method))].map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </FilterField>
        <FilterField label="Worker">
          <select className={fieldClassName()} value={worker} onChange={(e) => setWorker(e.target.value)}>
            <option value="all">All workers</option>
            {workers.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        </FilterField>
      </FilterBar>

      <DataTable
        columns={columns}
        data={filteredPayments}
        searchPlaceholder="Search payment ID, Job ID, customer, worker"
        toolbar={
          <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            <span className="rounded-full border border-border/70 px-3 py-2">
              Paid: {filteredPayments.filter((payment) => payment.status === "Paid").length}
            </span>
            <span className="rounded-full border border-border/70 px-3 py-2">
              Pending: {filteredPayments.filter((payment) => payment.status === "Payment Pending").length}
            </span>
          </div>
        }
      />
    </div>
  );
}

