"use client";

import Link from "next/link";
import { AlertTriangle, LocateFixed, Radar, ShieldCheck, Siren } from "lucide-react";

import { areaCoordinates, bookings, liveAlerts, workers } from "@/data";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const activeWorkers = workers.filter((worker) => worker.availabilityStatus === "Online");
const activeBookings = bookings.filter(
  (booking) => booking.bookingStatus === "Assigned" || booking.bookingStatus === "In Progress"
);

export default function LiveMapPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Ops Map"
        title="Live Operations Map"
        description="A polished realtime monitoring layout for future map integration, showing worker markers, live bookings, delayed jobs, and emergency attention zones."
        badge="Map placeholder UI"
        actions={<Button asChild><Link href="/live-bookings">Open live bookings</Link></Button>}
      />

      <div className="grid gap-4 xl:grid-cols-[1.3fr_0.7fr]">
        <Card className="overflow-hidden">
          <CardHeader>
            <CardTitle>City Operations Surface</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative h-[640px] overflow-hidden rounded-[1.8rem] border border-border/70 bg-[radial-gradient(circle_at_20%_20%,rgba(8,145,178,0.22),transparent_25%),radial-gradient(circle_at_80%_18%,rgba(245,158,11,0.18),transparent_22%),linear-gradient(180deg,rgba(255,255,255,0.7),rgba(241,245,249,0.85))] dark:bg-[radial-gradient(circle_at_20%_20%,rgba(8,145,178,0.25),transparent_25%),radial-gradient(circle_at_80%_18%,rgba(245,158,11,0.12),transparent_22%),linear-gradient(180deg,rgba(15,23,42,0.92),rgba(2,6,23,0.98))]">
              <div className="absolute inset-0 dashboard-dots opacity-60" />
              <div className="absolute inset-x-8 top-8 flex items-center justify-between rounded-[1.1rem] border border-border/70 bg-card/80 px-4 py-3 backdrop-blur">
                <div>
                  <p className="font-medium">Bengaluru operating zones</p>
                  <p className="text-sm text-muted-foreground">Worker markers, live jobs, emergency signals, and area demand overlays</p>
                </div>
                <div className="flex gap-2 text-xs">
                  <span className="rounded-full border border-border/70 bg-background/70 px-3 py-1">Worker</span>
                  <span className="rounded-full border border-border/70 bg-background/70 px-3 py-1">Booking</span>
                  <span className="rounded-full border border-border/70 bg-background/70 px-3 py-1">Alert</span>
                </div>
              </div>

              {Object.entries(areaCoordinates).map(([area, coord]) => (
                <div key={area} className="absolute" style={{ left: `${coord.x}%`, top: `${coord.y}%` }}>
                  <div className="relative -translate-x-1/2 -translate-y-1/2">
                    <div className="absolute inset-0 animate-ping rounded-full bg-primary/20" />
                    <div className="relative rounded-full border border-border/70 bg-card/85 px-3 py-1 text-xs font-medium shadow-soft-xl">
                      {area}
                    </div>
                  </div>
                </div>
              ))}

              {activeWorkers.map((worker) => (
                <div
                  key={worker.id}
                  className="absolute"
                  style={{ left: `${worker.currentLocation.x}%`, top: `${worker.currentLocation.y}%` }}
                >
                  <div className="relative -translate-x-1/2 -translate-y-1/2">
                    <div className="absolute inset-0 animate-ping rounded-full bg-emerald-500/30" />
                    <div className="relative grid size-4 place-items-center rounded-full border-2 border-white bg-emerald-500 shadow-lg" />
                  </div>
                </div>
              ))}

              {activeBookings.map((booking) => {
                const coord = areaCoordinates[booking.address.area as keyof typeof areaCoordinates];
                if (!coord) return null;
                return (
                  <div
                    key={booking.jobId}
                    className="absolute"
                    style={{ left: `${coord.x + 3}%`, top: `${coord.y - 2}%` }}
                  >
                    <div className="relative -translate-x-1/2 -translate-y-1/2">
                      <div className="rounded-full border-2 border-white bg-amber-500 p-2 shadow-lg" />
                    </div>
                  </div>
                );
              })}

              {liveAlerts.map((alert) => {
                const coord = areaCoordinates[alert.area as keyof typeof areaCoordinates];
                if (!coord) return null;
                return (
                  <div
                    key={alert.id}
                    className="absolute"
                    style={{ left: `${coord.x - 2}%`, top: `${coord.y + 2}%` }}
                  >
                    <div className="relative -translate-x-1/2 -translate-y-1/2">
                      <div className="absolute inset-0 animate-ping rounded-full bg-rose-500/30" />
                      <div className="relative grid size-6 place-items-center rounded-full bg-rose-500 text-white shadow-lg">
                        <AlertTriangle className="size-3.5" />
                      </div>
                    </div>
                  </div>
                );
              })}

              <div className="absolute bottom-8 left-8 rounded-[1.2rem] border border-border/70 bg-card/80 p-4 backdrop-blur">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="size-4 text-primary" />
                  <p className="font-medium">Protected calling</p>
                </div>
                <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                  Worker markers can trigger masked “Call Customer” and “Call Worker” actions later without exposing direct phone numbers.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-4">
          <Card>
            <CardHeader>
              <CardTitle>Live Worker Cards</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {activeWorkers.slice(0, 5).map((worker) => (
                <div key={worker.id} className="rounded-[1.1rem] border border-border/70 bg-background/50 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-medium">{worker.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {worker.currentArea} · {worker.serviceCategories.join(", ")}
                      </p>
                    </div>
                    <StatusBadge status={worker.availabilityStatus} />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Emergency & Delayed Jobs</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {liveAlerts.map((alert) => (
                <div key={alert.id} className="rounded-[1.1rem] border border-border/70 bg-background/50 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      {alert.severity === "Critical" ? <Siren className="size-4 text-rose-500" /> : <Radar className="size-4 text-primary" />}
                      <p className="font-medium">{alert.title}</p>
                    </div>
                    <StatusBadge status={alert.severity === "Critical" ? "Cancelled" : "Pending"} />
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{alert.description}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>New Booking Signals</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {activeBookings.slice(0, 4).map((booking) => (
                <Link
                  key={booking.jobId}
                  href={`/bookings/${booking.jobId}`}
                  className="block rounded-[1.1rem] border border-border/70 bg-background/50 p-4 transition-colors hover:border-primary/30"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-medium">{booking.jobId}</p>
                      <p className="text-sm text-muted-foreground">
                        {booking.service} · {booking.address.area}
                      </p>
                    </div>
                    <LocateFixed className="size-4 text-primary" />
                  </div>
                </Link>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

