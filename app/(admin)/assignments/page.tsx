import Link from "next/link";
import { ArrowRightLeft, BriefcaseBusiness, Clock3, LocateFixed, Siren, UsersRound } from "lucide-react";

import { bookings, workers } from "@/data";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDateTime } from "@/lib/format";

const dispatchQueue = bookings.filter((booking) => booking.bookingStatus === "Assigned");
const activeFieldJobs = bookings.filter((booking) => booking.bookingStatus === "In Progress");
const needsAttention = bookings.filter((booking) => booking.workerStatus === "Delayed");
const standbyWorkers = workers.filter(
  (worker) => worker.availabilityStatus === "Online" && worker.dutyStatus === "On Duty"
);

export default function AssignmentsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Dispatch"
        title="Assignments Board"
        description="An operations-first view for matching nearby workers to jobs, monitoring acceptance, and surfacing any SLA risks before customers feel them."
        badge={`${standbyWorkers.length} workers on standby`}
        actions={
          <Button asChild>
            <Link href="/workers">
              <UsersRound className="size-4" />
              Open worker roster
            </Link>
          </Button>
        }
      />

      <div className="grid gap-4 xl:grid-cols-[1.3fr_0.7fr]">
        <div className="grid gap-4 xl:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle>Dispatch Queue</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {dispatchQueue.slice(0, 5).map((booking) => (
                <Link
                  key={booking.jobId}
                  href={`/bookings/${booking.jobId}`}
                  className="block rounded-[1.1rem] border border-border/70 bg-background/50 p-4 transition-colors hover:border-primary/25"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-medium">{booking.jobId}</p>
                    <StatusBadge status={booking.workerStatus} />
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {booking.service} · {booking.address.area}
                  </p>
                  <p className="mt-2 text-xs text-muted-foreground">
                    Scheduled {formatDateTime(booking.scheduledFor)}
                  </p>
                </Link>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Active Field Jobs</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {activeFieldJobs.map((booking) => (
                <Link
                  key={booking.jobId}
                  href={`/bookings/${booking.jobId}`}
                  className="block rounded-[1.1rem] border border-border/70 bg-background/50 p-4 transition-colors hover:border-primary/25"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-medium">{booking.jobId}</p>
                    <StatusBadge status={booking.bookingStatus} />
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {booking.assignedWorkerName} · {booking.address.area}
                  </p>
                </Link>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Needs Attention</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {needsAttention.map((booking) => (
                <div key={booking.jobId} className="rounded-[1.1rem] border border-amber-500/20 bg-amber-500/5 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-medium">{booking.jobId}</p>
                    <StatusBadge status="Delayed" />
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {booking.customerName} · {booking.address.area}
                  </p>
                  <div className="mt-3 flex gap-2">
                    <Button size="sm" variant="outline">
                      <ArrowRightLeft className="size-4" />
                      Reassign
                    </Button>
                    <Button size="sm" variant="outline">
                      <Siren className="size-4" />
                      Escalate
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-4">
          <Card>
            <CardHeader>
              <CardTitle>Nearby Available Workers</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {standbyWorkers.map((worker) => (
                <Link
                  key={worker.id}
                  href={`/workers/${worker.id}`}
                  className="block rounded-[1.1rem] border border-border/70 bg-background/50 p-4 transition-colors hover:border-primary/25"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-medium">{worker.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {worker.currentArea} · {worker.serviceCategories.join(", ")}
                      </p>
                    </div>
                    <StatusBadge status={worker.availabilityStatus} />
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
                    <div className="rounded-xl bg-secondary/40 px-3 py-2">
                      <p className="text-muted-foreground">Jobs today</p>
                      <p className="font-medium">{worker.performance.jobsToday}</p>
                    </div>
                    <div className="rounded-xl bg-secondary/40 px-3 py-2">
                      <p className="text-muted-foreground">Avg response</p>
                      <p className="font-medium">{worker.performance.avgResponseMinutes} min</p>
                    </div>
                  </div>
                </Link>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Assignment Rules</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-muted-foreground">
              <div className="flex items-start gap-3 rounded-[1.1rem] border border-border/70 bg-background/50 p-4">
                <Clock3 className="mt-0.5 size-4 text-primary" />
                Emergency jobs should be acknowledged within 12 minutes, otherwise they automatically surface in the alert stack.
              </div>
              <div className="flex items-start gap-3 rounded-[1.1rem] border border-border/70 bg-background/50 p-4">
                <LocateFixed className="mt-0.5 size-4 text-primary" />
                Worker selection prioritizes area proximity, skill match, and the current on-duty state.
              </div>
              <div className="flex items-start gap-3 rounded-[1.1rem] border border-border/70 bg-background/50 p-4">
                <BriefcaseBusiness className="mt-0.5 size-4 text-primary" />
                Job IDs remain consistent across dispatch, support, invoice, and settlement workflows.
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

