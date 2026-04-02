import Link from "next/link";
import { notFound } from "next/navigation";
import { FileText, MapPinned, Phone, ShieldCheck, UserRound } from "lucide-react";

import {
  getBookingByJobId,
  getComplaintsForJob,
  getCustomerById,
  getPaymentById,
  getWorkerById
} from "@/data";
import { DetailCard } from "@/components/shared/detail-card";
import { MaskedPhone } from "@/components/shared/masked-phone";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { formatCurrency, formatDateTime } from "@/lib/format";

export default async function BookingDetailPage({
  params
}: {
  params: Promise<{ jobId: string }>;
}) {
  const { jobId } = await params;
  const booking = getBookingByJobId(jobId);

  if (!booking) {
    notFound();
  }

  const customer = getCustomerById(booking.customerId);
  const worker = booking.assignedWorkerId ? getWorkerById(booking.assignedWorkerId) : undefined;
  const payment = getPaymentById(booking.paymentId);
  const supportHistory = getComplaintsForJob(booking.jobId);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Booking Detail"
        title={booking.jobId}
        description="Complete operational record for this job with protected communication, assignment tracking, finance status, and support context."
        badge={booking.service}
        actions={
          <>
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
          </>
        }
      />

      <Card className="border-primary/15 bg-primary/5">
        <CardContent className="flex flex-col gap-4 p-5 md:flex-row md:items-center md:justify-between">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge status={booking.bookingStatus} />
              <StatusBadge status={booking.paymentStatus} />
              <StatusBadge status={booking.workerStatus} />
            </div>
            <p className="text-sm text-muted-foreground">
              Booked on {formatDateTime(booking.bookingDate)} · Scheduled for {formatDateTime(booking.scheduledFor)}
            </p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-background/70 px-3 py-2 text-sm font-medium text-primary">
            <ShieldCheck className="size-4" />
            Job ID visible across bookings, payments, and support
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 xl:grid-cols-[1.05fr_0.95fr]">
        <div className="space-y-4">
          <DetailCard title="Customer" description="Customer profile and protected contact handling.">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Customer name</p>
                <p className="font-medium">{booking.customerName}</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Customer ID</p>
                <p className="font-medium">{customer?.id ?? booking.customerId}</p>
              </div>
            </div>
            <div className="mt-5">
              <MaskedPhone value={booking.customerMaskedPhone} showActions />
            </div>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Area</p>
                <p className="font-medium">{booking.address.area}</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Address</p>
                <p className="font-medium">
                  {booking.address.line1}, {booking.address.city} {booking.address.pincode}
                </p>
              </div>
            </div>
          </DetailCard>

          <DetailCard title="Service" description="Scope, urgency, amount, and contextual job notes.">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <p className="text-sm text-muted-foreground">Category</p>
                <p className="font-medium">{booking.service}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Sub-service</p>
                <p className="font-medium">{booking.subService}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Priority</p>
                <p className="font-medium">{booking.priority}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Amount</p>
                <p className="font-medium">{formatCurrency(booking.amount)}</p>
              </div>
            </div>
            <Separator className="my-5" />
            <div className="space-y-3">
              <div>
                <p className="text-sm text-muted-foreground">Customer notes</p>
                <ul className="mt-2 space-y-2 text-sm leading-6 text-foreground">
                  {booking.notes.map((note) => (
                    <li key={note}>• {note}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Internal notes</p>
                <ul className="mt-2 space-y-2 text-sm leading-6 text-foreground">
                  {booking.internalNotes.map((note) => (
                    <li key={note}>• {note}</li>
                  ))}
                </ul>
              </div>
            </div>
          </DetailCard>

          <DetailCard title="Timeline" description="Visual lifecycle from booking to fulfillment.">
            <div className="space-y-5">
              {booking.timeline.map((event, index) => (
                <div key={event.id} className="relative pl-10">
                  {index < booking.timeline.length - 1 ? (
                    <span className="absolute left-[11px] top-8 h-full w-px bg-border" />
                  ) : null}
                  <span className="absolute left-0 top-1.5 grid size-6 place-items-center rounded-full bg-primary/15 text-primary">
                    <span className="size-2 rounded-full bg-primary" />
                  </span>
                  <div className="rounded-[1.1rem] border border-border/70 bg-background/50 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <p className="font-medium">{event.title}</p>
                      <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                        {formatDateTime(event.timestamp)}
                      </p>
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground">{event.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </DetailCard>
        </div>

        <div className="space-y-4">
          <DetailCard
            title="Assignment"
            description="Worker allocation, dispatch state, and live status."
            action={
              worker ? (
                <Button asChild variant="outline" size="sm">
                  <Link href={`/workers/${worker.id}`}>Open worker</Link>
                </Button>
              ) : undefined
            }
          >
            {worker ? (
              <div className="space-y-4">
                <div className="flex items-center gap-3 rounded-[1.15rem] border border-border/70 bg-background/50 p-4">
                  <div className={`grid size-12 place-items-center rounded-2xl bg-gradient-to-br text-white ${worker.profileColor}`}>
                    <UserRound className="size-5" />
                  </div>
                  <div>
                    <p className="font-medium">{worker.name}</p>
                    <p className="text-sm text-muted-foreground">{worker.serviceCategories.join(", ")}</p>
                  </div>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <p className="text-sm text-muted-foreground">Worker ID</p>
                    <p className="font-medium">{worker.id}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Masked worker phone</p>
                    <p className="font-medium">{worker.maskedPhone}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Live status</p>
                    <div className="mt-2">
                      <StatusBadge status={booking.workerStatus} />
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Last location update</p>
                    <p className="font-medium">{formatDateTime(worker.lastLocationUpdate)}</p>
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">This booking is still waiting for assignment.</p>
            )}
          </DetailCard>

          <DetailCard title="Payment" description="Payment collection and settlement state.">
            {payment ? (
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <p className="text-sm text-muted-foreground">Payment ID</p>
                  <p className="font-medium">{payment.id}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Method</p>
                  <p className="font-medium">{payment.method}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Customer payment</p>
                  <p className="font-medium">{formatCurrency(payment.amount)}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Worker payout</p>
                  <p className="font-medium">{formatCurrency(payment.workerPayout)}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Platform fee</p>
                  <p className="font-medium">{formatCurrency(payment.platformFee)}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Settlement status</p>
                  <p className="font-medium">{payment.settlementStatus}</p>
                </div>
              </div>
            ) : null}
          </DetailCard>

          <DetailCard title="Uploaded Media" description="Photos and proof artifacts attached to the job.">
            <div className="grid gap-3">
              {booking.uploadedMedia.length ? (
                booking.uploadedMedia.map((media) => (
                  <div key={media.id} className="rounded-[1.15rem] border border-dashed border-border/70 bg-background/50 p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="font-medium">{media.label}</p>
                        <p className="text-sm text-muted-foreground">{media.type}</p>
                      </div>
                      <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                        {formatDateTime(media.uploadedAt)}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">No media uploaded yet for this job.</p>
              )}
            </div>
          </DetailCard>

          <DetailCard title="Support & Complaint History" description="Linked complaint records and internal follow-ups.">
            <div className="space-y-3">
              {supportHistory.length ? (
                supportHistory.map((complaint) => (
                  <div key={complaint.id} className="rounded-[1.15rem] border border-border/70 bg-background/50 p-4">
                    <div className="flex items-center justify-between gap-3">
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
                    <p className="mt-3 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                      Owner: {complaint.owner}
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">No support tickets linked to this booking.</p>
              )}
            </div>
          </DetailCard>
        </div>
      </div>

      <Card>
        <CardContent className="flex flex-col gap-3 p-5 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-medium">Backend integration ready</p>
            <p className="text-sm text-muted-foreground">
              This detail page is structured for live APIs later: booking, customer, worker, payment, media, and complaint data are isolated cleanly.
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <FileText className="size-4" />
              Download invoice
            </Button>
            <Button asChild>
              <Link href="/support">Open support queue</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
