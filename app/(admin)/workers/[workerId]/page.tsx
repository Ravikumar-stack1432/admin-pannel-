import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarClock, CreditCard, LocateFixed, ShieldCheck, UserRound } from "lucide-react";

import {
  complaints,
  getBookingsForWorker,
  getPaymentsForWorker,
  getWorkerById
} from "@/data";
import { DetailCard } from "@/components/shared/detail-card";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { formatCurrency, formatDateTime } from "@/lib/format";

export default async function WorkerDetailPage({
  params
}: {
  params: Promise<{ workerId: string }>;
}) {
  const { workerId } = await params;
  const worker = getWorkerById(workerId);

  if (!worker) {
    notFound();
  }

  const assignedJobs = getBookingsForWorker(worker.id);
  const payoutHistory = getPaymentsForWorker(worker.id);
  const workerComplaints = complaints.filter((complaint) => complaint.workerId === worker.id);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Worker Detail"
        title={worker.name}
        description="Personal profile, skill coverage, active assignments, earnings, attendance, and complaint history for this field worker."
        badge={worker.id}
        actions={
          <>
            <Button variant="outline">
              <ShieldCheck className="size-4" />
              Verification check
            </Button>
            <Button asChild>
              <Link href="/assignments">Open dispatch board</Link>
            </Button>
          </>
        }
      />

      <Card className="border-primary/15 bg-primary/5">
        <CardContent className="flex flex-col gap-4 p-5 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <div className={`grid size-16 place-items-center rounded-[1.6rem] bg-gradient-to-br text-white ${worker.profileColor}`}>
              <UserRound className="size-7" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-display text-2xl font-semibold">{worker.name}</p>
                <StatusBadge status={worker.availabilityStatus} />
              </div>
              <p className="text-sm text-muted-foreground">
                {worker.serviceCategories.join(", ")} · Joined {formatDateTime(worker.joinedAt)}
              </p>
            </div>
          </div>
          <div className="grid gap-2 text-sm">
            <div className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/70 px-3 py-2">
              <LocateFixed className="size-4 text-primary" />
              {worker.currentArea} · {formatDateTime(worker.lastLocationUpdate)}
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/70 px-3 py-2">
              <CalendarClock className="size-4 text-primary" />
              {worker.dutyStatus}
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 xl:grid-cols-[1.05fr_0.95fr]">
        <div className="space-y-4">
          <DetailCard title="Personal Details" description="Identity, contact, area coverage, and verification state.">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <p className="text-sm text-muted-foreground">Worker ID</p>
                <p className="font-medium">{worker.id}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Verification</p>
                <p className="font-medium">{worker.verificationStatus}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Masked phone</p>
                <p className="font-medium">{worker.maskedPhone}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <p className="font-medium">{worker.email}</p>
              </div>
            </div>
          </DetailCard>

          <DetailCard title="Skill Details" description="Capabilities and live performance signal.">
            <div className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground">Service categories</p>
                <p className="font-medium">{worker.serviceCategories.join(", ")}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Skills</p>
                <ul className="mt-2 space-y-2 text-sm">
                  {worker.skills.map((skill) => (
                    <li key={skill}>• {skill}</li>
                  ))}
                </ul>
              </div>
              <div className="grid gap-4 md:grid-cols-3">
                <div>
                  <p className="text-sm text-muted-foreground">Rating</p>
                  <p className="font-medium">{worker.rating.toFixed(1)}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Completed jobs</p>
                  <p className="font-medium">{worker.completedJobs}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Cancelled jobs</p>
                  <p className="font-medium">{worker.cancelledJobs}</p>
                </div>
              </div>
            </div>
          </DetailCard>

          <DetailCard title="Assigned Jobs" description="Current and recent jobs mapped to this worker.">
            <div className="space-y-3">
              {assignedJobs.map((job) => (
                <Link
                  key={job.jobId}
                  href={`/bookings/${job.jobId}`}
                  className="block rounded-[1.1rem] border border-border/70 bg-background/50 p-4 transition-colors hover:border-primary/30"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-medium">{job.jobId}</p>
                      <p className="text-sm text-muted-foreground">
                        {job.customerName} · {job.service} · {job.address.area}
                      </p>
                    </div>
                    <StatusBadge status={job.bookingStatus} />
                  </div>
                </Link>
              ))}
            </div>
          </DetailCard>

          <DetailCard title="Complaint History" description="Issues linked to this worker.">
            <div className="space-y-3">
              {workerComplaints.length ? (
                workerComplaints.map((complaint) => (
                  <div key={complaint.id} className="rounded-[1.1rem] border border-border/70 bg-background/50 p-4">
                    <div className="flex items-center justify-between">
                      <p className="font-medium">{complaint.category}</p>
                      <StatusBadge
                        status={
                          complaint.status === "Escalated"
                            ? "Cancelled"
                            : complaint.status === "Open"
                              ? "Pending"
                              : complaint.status === "In Review"
                                ? "Assigned"
                                : "Completed"
                        }
                      />
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground">{complaint.summary}</p>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">No complaints are linked to this worker.</p>
              )}
            </div>
          </DetailCard>
        </div>

        <div className="space-y-4">
          <DetailCard title="Live Status" description="Realtime operational context and daily productivity.">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <p className="text-sm text-muted-foreground">Jobs today</p>
                <p className="font-medium">{worker.performance.jobsToday}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Avg response</p>
                <p className="font-medium">{worker.performance.avgResponseMinutes} min</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Avg completion</p>
                <p className="font-medium">{worker.performance.avgCompletionMinutes} min</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">On-time rate</p>
                <p className="font-medium">{worker.performance.onTimeRate}%</p>
              </div>
            </div>
          </DetailCard>

          <DetailCard title="Earnings" description="Wallet balance and payout snapshots.">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <p className="text-sm text-muted-foreground">Wallet balance</p>
                <p className="font-medium">{formatCurrency(worker.walletBalance)}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total payout records</p>
                <p className="font-medium">{payoutHistory.length}</p>
              </div>
            </div>
            <div className="mt-4 space-y-3">
              {worker.payoutHistory.map((payout) => (
                <div key={payout.id} className="rounded-[1.1rem] border border-border/70 bg-background/50 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-medium">{payout.id}</p>
                      <p className="text-sm text-muted-foreground">{formatDateTime(payout.date)}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">{formatCurrency(payout.amount)}</p>
                      <p className="text-sm text-muted-foreground">{payout.status}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </DetailCard>

          <DetailCard title="Attendance & Duty Logs" description="Recent attendance sessions.">
            <div className="space-y-3">
              {worker.attendanceLogs.map((log) => (
                <div key={log.date} className="rounded-[1.1rem] border border-border/70 bg-background/50 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-medium">{log.date}</p>
                    <p className="text-sm text-muted-foreground">{log.hours} hrs</p>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Login {log.login} · Logout {log.logout}
                  </p>
                </div>
              ))}
            </div>
          </DetailCard>

          <DetailCard title="Payout History" description="Linked payment settlements to this worker.">
            <div className="space-y-3">
              {payoutHistory.map((payment) => (
                <div key={payment.id} className="rounded-[1.1rem] border border-border/70 bg-background/50 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <CreditCard className="size-4 text-primary" />
                      <div>
                        <p className="font-medium">{payment.id}</p>
                        <p className="text-sm text-muted-foreground">{payment.jobId}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">{formatCurrency(payment.workerPayout)}</p>
                      <p className="text-sm text-muted-foreground">{payment.settlementStatus}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </DetailCard>
        </div>
      </div>
    </div>
  );
}
