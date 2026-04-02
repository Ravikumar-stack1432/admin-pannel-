export * from "@/data/analytics";
export * from "@/data/bookings";
export * from "@/data/complaints";
export * from "@/data/customers";
export * from "@/data/geo";
export * from "@/data/payments";
export * from "@/data/workers";

import { bookings } from "@/data/bookings";
import { complaints } from "@/data/complaints";
import { customers } from "@/data/customers";
import { payments } from "@/data/payments";
import { workers } from "@/data/workers";

export function getBookingByJobId(jobId: string) {
  return bookings.find((booking) => booking.jobId === jobId);
}

export function getWorkerById(workerId: string) {
  return workers.find((worker) => worker.id === workerId);
}

export function getCustomerById(customerId: string) {
  return customers.find((customer) => customer.id === customerId);
}

export function getPaymentById(paymentId: string) {
  return payments.find((payment) => payment.id === paymentId);
}

export function getComplaintsForJob(jobId: string) {
  return complaints.filter((complaint) => complaint.jobId === jobId);
}

export function getBookingsForWorker(workerId: string) {
  return bookings.filter((booking) => booking.assignedWorkerId === workerId);
}

export function getBookingsForCustomer(customerId: string) {
  return bookings.filter((booking) => booking.customerId === customerId);
}

export function getPaymentsForWorker(workerId: string) {
  return payments.filter((payment) => payment.workerId === workerId);
}

export function getPaymentsForCustomer(customerId: string) {
  return payments.filter((payment) => payment.customerId === customerId);
}

