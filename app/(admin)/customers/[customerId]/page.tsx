import Link from "next/link";
import { notFound } from "next/navigation";
import { CreditCard, MapPinned, ShieldCheck } from "lucide-react";

import {
  complaints,
  getBookingsForCustomer,
  getCustomerById,
  getPaymentsForCustomer
} from "@/data";
import { DetailCard } from "@/components/shared/detail-card";
import { MaskedPhone } from "@/components/shared/masked-phone";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { formatCurrency, formatDateTime } from "@/lib/format";

export default async function CustomerDetailPage({
  params
}: {
  params: Promise<{ customerId: string }>;
}) {
  const { customerId } = await params;
  const customer = getCustomerById(customerId);

  if (!customer) {
    notFound();
  }

  const bookingHistory = getBookingsForCustomer(customer.id);
  const paymentHistory = getPaymentsForCustomer(customer.id);
  const disputeHistory = complaints.filter((complaint) => complaint.customerId === customer.id);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Customer Detail"
        title={customer.name}
        description="Customer profile with masked communication, service preferences, spend patterns, refunds, dispute history, and internal admin context."
        badge={customer.id}
        actions={
          <>
            <Button variant="outline">
              <ShieldCheck className="size-4" />
              Protected contact
            </Button>
            <Button asChild>
              <Link href="/support">Open support queue</Link>
            </Button>
          </>
        }
      />

      <div className="grid gap-4 xl:grid-cols-[1.05fr_0.95fr]">
        <div className="space-y-4">
          <DetailCard title="Customer Profile" description="Core customer account metadata.">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <p className="font-medium">{customer.email}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Joined</p>
                <p className="font-medium">{formatDateTime(customer.joinedAt)}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Area</p>
                <p className="font-medium">
                  {customer.area}, {customer.city}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Repeat tag</p>
                <p className="font-medium">{customer.repeatCustomer ? "Repeat customer" : "New customer"}</p>
              </div>
            </div>
            <div className="mt-5">
              <MaskedPhone value={customer.maskedPhone} showActions />
            </div>
          </DetailCard>

          <DetailCard title="Booking History" description="Every booking linked to this customer.">
            <div className="space-y-3">
              {bookingHistory.map((booking) => (
                <Link
                  key={booking.jobId}
                  href={`/bookings/${booking.jobId}`}
                  className="block rounded-[1.1rem] border border-border/70 bg-background/50 p-4 transition-colors hover:border-primary/30"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-medium">{booking.jobId}</p>
                      <p className="text-sm text-muted-foreground">
                        {booking.service} · {booking.subService}
                      </p>
                    </div>
                    <StatusBadge status={booking.bookingStatus} />
                  </div>
                  <p className="mt-2 text-xs text-muted-foreground">{formatDateTime(booking.bookingDate)}</p>
                </Link>
              ))}
            </div>
          </DetailCard>

          <DetailCard title="Saved Addresses" description="Serviceable addresses on file.">
            <div className="space-y-3">
              {customer.savedAddresses.map((address) => (
                <div key={`${address.line1}-${address.pincode}`} className="rounded-[1.1rem] border border-border/70 bg-background/50 p-4">
                  <div className="flex items-start gap-3">
                    <MapPinned className="mt-0.5 size-4 text-primary" />
                    <div>
                      <p className="font-medium">{address.line1}</p>
                      <p className="text-sm text-muted-foreground">
                        {address.area}, {address.city} {address.pincode}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </DetailCard>
        </div>

        <div className="space-y-4">
          <DetailCard title="Preferences & Notes" description="Service mix and internal admin context.">
            <div className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground">Preferred services</p>
                <p className="font-medium">{customer.preferredServices.join(", ")}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Internal notes</p>
                <ul className="mt-2 space-y-2 text-sm">
                  {customer.internalNotes.map((note) => (
                    <li key={note}>• {note}</li>
                  ))}
                </ul>
              </div>
            </div>
          </DetailCard>

          <DetailCard title="Spend & Refunds" description="Lifetime value and refund behavior.">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <p className="text-sm text-muted-foreground">Total spend</p>
                <p className="font-medium">{formatCurrency(customer.totalSpend)}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total bookings</p>
                <p className="font-medium">{customer.totalBookings}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Last booking</p>
                <p className="font-medium">{formatDateTime(customer.lastBookingDate)}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Cancellation count</p>
                <p className="font-medium">{customer.cancellationCount}</p>
              </div>
            </div>
            <div className="mt-4 space-y-3">
              {customer.refundHistory.length ? (
                customer.refundHistory.map((refund) => (
                  <div key={refund.id} className="rounded-[1.1rem] border border-border/70 bg-background/50 p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="font-medium">{refund.id}</p>
                        <p className="text-sm text-muted-foreground">{refund.reason}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">{formatCurrency(refund.amount)}</p>
                        <p className="text-sm text-muted-foreground">{formatDateTime(refund.date)}</p>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">No refunds have been issued for this customer.</p>
              )}
            </div>
          </DetailCard>

          <DetailCard title="Disputes & Payment History" description="Dispute patterns and linked payments.">
            <div className="space-y-3">
              {paymentHistory.map((payment) => (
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
                      <p className="font-medium">{formatCurrency(payment.amount)}</p>
                      <StatusBadge status={payment.status} className="mt-2" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 space-y-3">
              {disputeHistory.length ? (
                disputeHistory.map((complaint) => (
                  <div key={complaint.id} className="rounded-[1.1rem] border border-border/70 bg-background/50 p-4">
                    <p className="font-medium">{complaint.category}</p>
                    <p className="mt-2 text-sm text-muted-foreground">{complaint.summary}</p>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">No disputes logged for this customer.</p>
              )}
            </div>
          </DetailCard>
        </div>
      </div>
    </div>
  );
}
