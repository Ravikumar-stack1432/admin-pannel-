"use client";

import * as React from "react";
import Link from "next/link";
import type { ColumnDef } from "@tanstack/react-table";
import {
  Download,
  FileText,
  MapPinned,
  MessageSquarePlus,
  Phone,
  RefreshCcw,
  ShieldCheck,
  UserRoundPlus,
  WalletCards,
  XCircle
} from "lucide-react";

import { useAdminRole } from "@/components/providers/admin-role-provider";
import { DataTable } from "@/components/shared/data-table";
import { FilterBar } from "@/components/shared/filter-bar";
import { PageHeader } from "@/components/shared/page-header";
import { SlideOver } from "@/components/shared/slide-over";
import { StatusBadge } from "@/components/shared/status-badge";
import { bookings, workers } from "@/data";
import { formatCurrency, formatDateTime } from "@/lib/format";
import type { Booking } from "@/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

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

function BookingActionsDrawer({ booking }: { booking: Booking }) {
  const { can, role } = useAdminRole();

  return (
    <SlideOver
      title={`Manage ${booking.jobId}`}
      description="Front-end only action placeholders are wired for future backend integration."
      trigger={
        <Button variant="outline" size="sm">
          Manage
        </Button>
      }
    >
      <div className="space-y-6">
        <Card className="border-primary/15 bg-primary/5">
          <CardContent className="grid gap-3 p-5">
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-display text-2xl font-semibold">{booking.jobId}</p>
              <StatusBadge status={booking.bookingStatus} />
              <StatusBadge status={booking.paymentStatus} />
            </div>
            <p className="text-sm text-muted-foreground">
              {booking.customerName} · {booking.customerMaskedPhone} · {booking.address.area}
            </p>
            <div className="flex items-center gap-2 text-sm text-primary">
              <ShieldCheck className="size-4" />
              Masked communication is active for this booking
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-3">
          <Button asChild className="justify-start">
            <Link href={`/bookings/${booking.jobId}`}>
              <FileText className="size-4" />
              View detail
            </Link>
          </Button>
          <Button
            variant="outline"
            className="justify-start"
            disabled={!can("assign_worker")}
            title={can("assign_worker") ? undefined : `Unavailable for ${role}`}
          >
            <UserRoundPlus className="size-4" />
            Assign worker
          </Button>
          <Button
            variant="outline"
            className="justify-start"
            disabled={!can("reassign_worker")}
            title={can("reassign_worker") ? undefined : `Unavailable for ${role}`}
          >
            <RefreshCcw className="size-4" />
            Reassign worker
          </Button>
          <Button
            variant="outline"
            className="justify-start"
            disabled={!can("update_booking_status")}
            title={can("update_booking_status") ? undefined : `Unavailable for ${role}`}
          >
            <WalletCards className="size-4" />
            Change status
          </Button>
          <Button asChild variant="outline" className="justify-start">
            <Link href="/live-map">
              <MapPinned className="size-4" />
              Open map
            </Link>
          </Button>
          <Button variant="outline" className="justify-start">
            <Phone className="size-4" />
            Call via masked number
          </Button>
          <Button asChild variant="outline" className="justify-start">
            <Link href="/payments">
              <WalletCards className="size-4" />
              View payment
            </Link>
          </Button>
          <Button variant="outline" className="justify-start">
            <Download className="size-4" />
            Download invoice
          </Button>
          <Button variant="outline" className="justify-start">
            <MessageSquarePlus className="size-4" />
            Add internal note
          </Button>
          <Button
            variant="outline"
            className="justify-start"
            disabled={!can("cancel_booking")}
            title={can("cancel_booking") ? undefined : `Unavailable for ${role}`}
          >
            <XCircle className="size-4" />
            Cancel booking
          </Button>
          <Button
            variant="outline"
            className="justify-start"
            disabled={!can("process_refund")}
            title={can("process_refund") ? undefined : `Unavailable for ${role}`}
          >
            <RefreshCcw className="size-4" />
            Refund
          </Button>
        </div>
      </div>
    </SlideOver>
  );
}

export default function BookingsPage() {
  const [dateRange, setDateRange] = React.useState("all");
  const [serviceType, setServiceType] = React.useState("all");
  const [subService, setSubService] = React.useState("all");
  const [areaQuery, setAreaQuery] = React.useState("");
  const [bookingStatus, setBookingStatus] = React.useState("all");
  const [paymentStatus, setPaymentStatus] = React.useState("all");
  const [assignedWorker, setAssignedWorker] = React.useState("all");
  const [priority, setPriority] = React.useState("all");
  const [customerType, setCustomerType] = React.useState("all");

  const filteredBookings = React.useMemo(() => {
    return bookings.filter((booking) => {
      const bookingDate = new Date(booking.bookingDate).getTime();
      const now = new Date("2026-03-25T12:00:00+05:30").getTime();
      const dayDiff = (now - bookingDate) / (1000 * 60 * 60 * 24);

      const matchesDate =
        dateRange === "all" ||
        (dateRange === "today" && dayDiff <= 1) ||
        (dateRange === "week" && dayDiff <= 7) ||
        (dateRange === "month" && dayDiff <= 30);

      const matchesService = serviceType === "all" || booking.service === serviceType;
      const matchesSubService = subService === "all" || booking.subService === subService;
      const matchesArea =
        !areaQuery ||
        `${booking.address.area} ${booking.address.city} ${booking.address.pincode}`
          .toLowerCase()
          .includes(areaQuery.toLowerCase());
      const matchesBookingStatus = bookingStatus === "all" || booking.bookingStatus === bookingStatus;
      const matchesPaymentStatus = paymentStatus === "all" || booking.paymentStatus === paymentStatus;
      const matchesWorker = assignedWorker === "all" || booking.assignedWorkerId === assignedWorker;
      const matchesPriority = priority === "all" || booking.priority === priority;
      const matchesCustomerType = customerType === "all" || booking.customerTag === customerType;

      return (
        matchesDate &&
        matchesService &&
        matchesSubService &&
        matchesArea &&
        matchesBookingStatus &&
        matchesPaymentStatus &&
        matchesWorker &&
        matchesPriority &&
        matchesCustomerType
      );
    });
  }, [
    areaQuery,
    assignedWorker,
    bookingStatus,
    customerType,
    dateRange,
    paymentStatus,
    priority,
    serviceType,
    subService
  ]);

  const subServices = React.useMemo(() => {
    const available = serviceType === "all" ? bookings : bookings.filter((booking) => booking.service === serviceType);
    return [...new Set(available.map((booking) => booking.subService))];
  }, [serviceType]);

  const columns = React.useMemo<ColumnDef<Booking>[]>(
    () => [
      {
        accessorKey: "jobId",
        header: "Job ID",
        cell: ({ row }) => (
          <Link href={`/bookings/${row.original.jobId}`} className="font-semibold text-primary hover:underline">
            {row.original.jobId}
          </Link>
        )
      },
      {
        accessorKey: "bookingDate",
        header: "Booking Date",
        cell: ({ row }) => formatDateTime(row.original.bookingDate)
      },
      {
        accessorKey: "customerName",
        header: "Customer",
        cell: ({ row }) => (
          <div>
            <p className="font-medium">{row.original.customerName}</p>
            <p className="text-xs text-muted-foreground">{row.original.customerMaskedPhone}</p>
          </div>
        )
      },
      {
        accessorKey: "service",
        header: "Service",
        cell: ({ row }) => (
          <div>
            <p className="font-medium">{row.original.service}</p>
            <p className="text-xs text-muted-foreground">{row.original.subService}</p>
          </div>
        )
      },
      {
        accessorKey: "address",
        header: "Address",
        cell: ({ row }) => (
          <div className="max-w-[220px]">
            <p className="truncate">{row.original.address.line1}</p>
            <p className="truncate text-xs text-muted-foreground">
              {row.original.address.area}, {row.original.address.pincode}
            </p>
          </div>
        )
      },
      {
        accessorKey: "assignedWorkerName",
        header: "Assigned Worker",
        cell: ({ row }) => (
          <div>
            <p className="font-medium">{row.original.assignedWorkerName ?? "Awaiting dispatch"}</p>
            <StatusBadge status={row.original.workerStatus} className="mt-2" />
          </div>
        )
      },
      {
        accessorKey: "bookingStatus",
        header: "Booking Status",
        cell: ({ row }) => <StatusBadge status={row.original.bookingStatus} />
      },
      {
        accessorKey: "paymentStatus",
        header: "Payment",
        cell: ({ row }) => <StatusBadge status={row.original.paymentStatus} />
      },
      {
        accessorKey: "amount",
        header: "Amount",
        cell: ({ row }) => formatCurrency(row.original.amount)
      },
      {
        accessorKey: "etaMinutes",
        header: "ETA",
        cell: ({ row }) => (row.original.etaMinutes ? `${row.original.etaMinutes} min` : "At site")
      },
      {
        accessorKey: "lastUpdated",
        header: "Last Updated",
        cell: ({ row }) => formatDateTime(row.original.lastUpdated)
      },
      {
        id: "actions",
        header: "Actions",
        cell: ({ row }) => <BookingActionsDrawer booking={row.original} />
      }
    ],
    []
  );

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Bookings"
        title="All Bookings"
        description="Advanced operations table with Job IDs, protected phone handling, assignment controls, payment visibility, and backend-ready action flows."
        badge={`${filteredBookings.length} visible jobs`}
      />

      <Card className="border-primary/15 bg-primary/5">
        <CardContent className="flex flex-col gap-3 p-5 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-medium">Protected communication policy</p>
            <p className="text-sm text-muted-foreground">
              Service providers never see direct customer phone numbers. All call actions remain masked bridge placeholders.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-background/70 px-3 py-2 text-sm font-medium text-primary">
            <ShieldCheck className="size-4" />
            Customer phone format: 98xxxx3210
          </div>
        </CardContent>
      </Card>

      <FilterBar
        description="Filter by time, location, service mix, payment state, worker assignment, urgency, or customer type."
        actions={
          <Button
            variant="outline"
            onClick={() => {
              setDateRange("all");
              setServiceType("all");
              setSubService("all");
              setAreaQuery("");
              setBookingStatus("all");
              setPaymentStatus("all");
              setAssignedWorker("all");
              setPriority("all");
              setCustomerType("all");
            }}
          >
            Reset filters
          </Button>
        }
      >
        <FilterField label="Date range">
          <select className={fieldClassName()} value={dateRange} onChange={(e) => setDateRange(e.target.value)}>
            <option value="all">All dates</option>
            <option value="today">Today</option>
            <option value="week">Last 7 days</option>
            <option value="month">Last 30 days</option>
          </select>
        </FilterField>
        <FilterField label="Service type">
          <select className={fieldClassName()} value={serviceType} onChange={(e) => setServiceType(e.target.value)}>
            <option value="all">All services</option>
            {[...new Set(bookings.map((booking) => booking.service))].map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
        </FilterField>
        <FilterField label="Sub-service">
          <select className={fieldClassName()} value={subService} onChange={(e) => setSubService(e.target.value)}>
            <option value="all">All sub-services</option>
            {subServices.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </FilterField>
        <FilterField label="City / Area / Pincode">
          <input
            className={fieldClassName()}
            value={areaQuery}
            onChange={(e) => setAreaQuery(e.target.value)}
            placeholder="Search location"
          />
        </FilterField>
        <FilterField label="Booking status">
          <select className={fieldClassName()} value={bookingStatus} onChange={(e) => setBookingStatus(e.target.value)}>
            <option value="all">All statuses</option>
            {[...new Set(bookings.map((booking) => booking.bookingStatus))].map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </FilterField>
        <FilterField label="Payment status">
          <select className={fieldClassName()} value={paymentStatus} onChange={(e) => setPaymentStatus(e.target.value)}>
            <option value="all">All payments</option>
            {[...new Set(bookings.map((booking) => booking.paymentStatus))].map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </FilterField>
        <FilterField label="Assigned worker">
          <select className={fieldClassName()} value={assignedWorker} onChange={(e) => setAssignedWorker(e.target.value)}>
            <option value="all">All workers</option>
            {workers.map((worker) => (
              <option key={worker.id} value={worker.id}>
                {worker.name}
              </option>
            ))}
          </select>
        </FilterField>
        <FilterField label="Emergency / Normal">
          <select className={fieldClassName()} value={priority} onChange={(e) => setPriority(e.target.value)}>
            <option value="all">All priorities</option>
            <option value="Emergency">Emergency</option>
            <option value="Normal">Normal</option>
          </select>
        </FilterField>
        <FilterField label="Customer type">
          <select className={fieldClassName()} value={customerType} onChange={(e) => setCustomerType(e.target.value)}>
            <option value="all">All customer types</option>
            <option value="New">New customer</option>
            <option value="Repeat">Repeat customer</option>
          </select>
        </FilterField>
      </FilterBar>

      <DataTable
        columns={columns}
        data={filteredBookings}
        searchPlaceholder="Search by Job ID, customer, service, area, worker"
        toolbar={
          <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            <span className="rounded-full border border-border/70 px-3 py-2">
              Emergency: {filteredBookings.filter((booking) => booking.priority === "Emergency").length}
            </span>
            <span className="rounded-full border border-border/70 px-3 py-2">
              Pending payment: {filteredBookings.filter((booking) => booking.paymentStatus === "Payment Pending").length}
            </span>
          </div>
        }
      />
    </div>
  );
}

