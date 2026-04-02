"use client";

import Link from "next/link";
import { AlertTriangle, MapPinned, Phone, Radar, ShieldCheck, Siren, TimerReset, Users } from "lucide-react";

import { delayedJobs, liveAlerts, bookings, workers } from "@/data";
import { formatCurrency, formatDateTime } from "@/lib/format";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const activeBookings = bookings.filter(
  (booking) => booking.bookingStatus === "Assigned" || booking.bookingStatus === "In Progress"
);

export default function LiveBookingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Realtime"
        title="Live Bookings"
        description="Track active jobs, emergency inflow, delayed routes, and protected call operations in one fast-moving dispatch view."
        badge={`${activeBookings.length} active jobs`}
        actions={
          <>
            <Button asChild variant="outline">
              <Link href="/live-map">
                <MapPinned className="size-4" />
                Open map
              </Link>
            </Button>
            <Button asChild>
              <Link href="/assignments">
                <Users className="size-4" />
                Dispatch board
              </Link>
            </Button>
          </>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Live jobs", value: activeBookings.length, icon: Radar },
          { label: "Emergency jobs", value: activeBookings.filter((job) => job.priority === "Emergency").length, icon: Siren },
          { label: "Delayed jobs", value: delayedJobs.length, icon: AlertTriangle },
          { label: "Online workers", value: workers.filter((worker) => worker.availabilityStatus === "Online").length, icon: Users }
        ].map((item) => {
          const Icon = item.icon;
          return (
            <Card key={item.label}>
              <CardContent className="flex items-center justify-between p-5">
                <div>
                  <p className="text-sm text-muted-foreground">{item.label}</p>
                  <p className="mt-3 font-display text-3xl font-semibold">{item.value}</p>
                </div>
                <div className="grid size-12 place-items-center rounded-2xl bg-primary/10 text-primary">
                  <Icon className="size-5" />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card className="border-primary/15 bg-primary/5">
        <CardContent className="flex flex-col gap-3 p-5 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-medium">Masked calling remains enforced</p>
            <p className="text-sm text-muted-foreground">
              Admin can initiate “Call Customer” or “Call Worker” actions, but providers still only see protected numbers like 98xxxx3210.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-background/70 px-3 py-2 text-sm font-medium text-primary">
            <ShieldCheck className="size-4" />
            Protected communication active
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 xl:grid-cols-[1.35fr_0.65fr]">
        <div className="space-y-4">
          {activeBookings.map((booking) => (
            <Card key={booking.jobId} className="overflow-hidden">
              <CardContent className="grid gap-5 p-5 lg:grid-cols-[1.25fr_0.9fr_0.7fr]">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-display text-xl font-semibold">{booking.jobId}</p>
                    <StatusBadge status={booking.bookingStatus} />
                    <StatusBadge status={booking.workerStatus} />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {booking.customerName} · {booking.customerMaskedPhone} · {booking.service} / {booking.subService}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {booking.address.line1}, {booking.address.area}
                  </p>
                </div>

                <div className="grid gap-2 text-sm">
                  <div className="flex items-center justify-between rounded-xl bg-secondary/40 px-3 py-2">
                    <span>Assigned worker</span>
                    <span className="font-medium">{booking.assignedWorkerName ?? "Pending"}</span>
                  </div>
                  <div className="flex items-center justify-between rounded-xl bg-secondary/40 px-3 py-2">
                    <span>ETA</span>
                    <span className="font-medium">{booking.etaMinutes ? `${booking.etaMinutes} min` : "On-site"}</span>
                  </div>
                  <div className="flex items-center justify-between rounded-xl bg-secondary/40 px-3 py-2">
                    <span>Amount</span>
                    <span className="font-medium">{formatCurrency(booking.amount)}</span>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <Button asChild>
                    <Link href={`/bookings/${booking.jobId}`}>Open detail</Link>
                  </Button>
                  <Button variant="outline">
                    <Phone className="size-4" />
                    Call Customer
                  </Button>
                  <Button asChild variant="outline">
                    <Link href="/live-map">
                      <MapPinned className="size-4" />
                      View on map
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-4">
          <Card>
            <CardHeader>
              <CardTitle>Operational Alerts</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {liveAlerts.map((alert) => (
                <div key={alert.id} className="rounded-[1.15rem] border border-border/70 bg-background/50 p-4">
                  <div className="flex items-center justify-between">
                    <p className="font-medium">{alert.title}</p>
                    <StatusBadge status={alert.severity === "Critical" ? "Cancelled" : "Pending"} />
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{alert.description}</p>
                  <p className="mt-3 text-xs uppercase tracking-[0.22em] text-muted-foreground">{alert.area}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>New Booking Queue</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {bookings.slice(0, 4).map((booking) => (
                <div key={booking.jobId} className="rounded-[1.15rem] border border-border/70 bg-background/50 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-medium">{booking.jobId}</p>
                    <TimerReset className="size-4 text-primary" />
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {booking.service} · {booking.address.area}
                  </p>
                  <p className="mt-2 text-xs text-muted-foreground">{formatDateTime(booking.bookingDate)}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Delayed Job Watchlist</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {delayedJobs.map((job) => (
                <Link
                  key={job.jobId}
                  href={`/bookings/${job.jobId}`}
                  className="block rounded-[1.15rem] border border-border/70 bg-background/50 p-4 transition-colors hover:border-primary/30"
                >
                  <div className="flex items-center justify-between">
                    <p className="font-medium">{job.jobId}</p>
                    <StatusBadge status="Delayed" />
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {job.customerName} · {job.address.area}
                  </p>
                </Link>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

