export type ServiceCategory =
  | "Plumbing"
  | "Electrician"
  | "Shifting"
  | "Cleaning"
  | "Repairing"
  | "Painting"
  | "AC Service"
  | "Carpenter"
  | "Appliance Repair";

export type BookingStatus =
  | "Pending"
  | "Assigned"
  | "In Progress"
  | "Completed"
  | "Cancelled";

export type WorkerProgressStatus =
  | "Unassigned"
  | "Assigned"
  | "En Route"
  | "Reached"
  | "Working"
  | "Delayed"
  | "Completed";

export type PaymentStatus =
  | "Payment Pending"
  | "Paid"
  | "Refunded"
  | "Partially Refunded";

export type WorkerAvailability = "Online" | "Offline";
export type DutyStatus = "On Duty" | "Off Duty";
export type VerificationStatus = "Verified" | "Pending Review" | "Flagged";
export type Priority = "Normal" | "Emergency";
export type CustomerTag = "New" | "Repeat";
export type SettlementStatus = "Pending Settlement" | "Settled" | "On Hold";
export type ComplaintStatus = "Open" | "In Review" | "Resolved" | "Escalated";
export type ComplaintPriority = "Low" | "Medium" | "High" | "Critical";
export type NotificationKind = "Alert" | "Info" | "Finance" | "Support" | "Success";
export type AdminRole =
  | "Super Admin"
  | "Admin"
  | "Operations Manager"
  | "Dispatcher"
  | "Finance Manager"
  | "Support Executive"
  | "Read-only Analyst";

export type Permission =
  | "view_dashboard"
  | "view_live_operations"
  | "view_bookings"
  | "assign_worker"
  | "reassign_worker"
  | "update_booking_status"
  | "cancel_booking"
  | "process_refund"
  | "view_workers"
  | "edit_worker"
  | "view_customers"
  | "view_payments"
  | "manage_settlements"
  | "view_reports"
  | "export_reports"
  | "manage_support"
  | "manage_notifications"
  | "manage_roles"
  | "manage_settings";

export interface Coordinates {
  x: number;
  y: number;
}

export interface Address {
  line1: string;
  landmark?: string;
  area: string;
  city: string;
  pincode: string;
}

export interface Service {
  id: string;
  name: string;
  category: ServiceCategory;
  subServices: string[];
  basePrice: number;
  averageDurationMinutes: number;
  slaLabel: string;
}

export interface JobTimelineEvent {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  type: "system" | "payment" | "assignment" | "customer" | "worker" | "support";
  actor?: string;
}

export interface UploadedMedia {
  id: string;
  label: string;
  type: "Before" | "After" | "Issue" | "Invoice";
  uploadedAt: string;
}

export interface Complaint {
  id: string;
  jobId?: string;
  customerId: string;
  workerId?: string;
  category: string;
  status: ComplaintStatus;
  priority: ComplaintPriority;
  summary: string;
  createdAt: string;
  lastUpdated: string;
  owner: string;
  resolutionETA: string;
  notes: string[];
}

export interface Booking {
  id: string;
  jobId: string;
  bookingDate: string;
  scheduledFor: string;
  customerId: string;
  customerName: string;
  customerMaskedPhone: string;
  service: string;
  serviceCategory: ServiceCategory;
  subService: string;
  address: Address;
  assignedWorkerId?: string;
  assignedWorkerName?: string;
  workerStatus: WorkerProgressStatus;
  bookingStatus: BookingStatus;
  paymentStatus: PaymentStatus;
  amount: number;
  etaMinutes: number;
  lastUpdated: string;
  priority: Priority;
  customerTag: CustomerTag;
  notes: string[];
  internalNotes: string[];
  timeline: JobTimelineEvent[];
  uploadedMedia: UploadedMedia[];
  supportHistory: string[];
  paymentId: string;
  communicationProtected: boolean;
}

export interface WorkerPerformanceSnapshot {
  jobsToday: number;
  avgResponseMinutes: number;
  avgCompletionMinutes: number;
  onTimeRate: number;
}

export interface AttendanceLog {
  date: string;
  login: string;
  logout: string;
  hours: number;
}

export interface PayoutHistory {
  id: string;
  date: string;
  amount: number;
  status: SettlementStatus;
}

export interface Worker {
  id: string;
  name: string;
  profileColor: string;
  skills: string[];
  serviceCategories: ServiceCategory[];
  rating: number;
  totalJobs: number;
  completedJobs: number;
  cancelledJobs: number;
  availabilityStatus: WorkerAvailability;
  dutyStatus: DutyStatus;
  currentArea: string;
  lastLocationUpdate: string;
  walletBalance: number;
  verificationStatus: VerificationStatus;
  phone: string;
  maskedPhone: string;
  email: string;
  currentLocation: Coordinates;
  performance: WorkerPerformanceSnapshot;
  attendanceLogs: AttendanceLog[];
  payoutHistory: PayoutHistory[];
  assignedJobIds: string[];
  complaintHistory: string[];
  joinedAt: string;
}

export interface RefundEntry {
  id: string;
  amount: number;
  date: string;
  reason: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  maskedPhone: string;
  email: string;
  area: string;
  city: string;
  totalBookings: number;
  totalSpend: number;
  lastBookingDate: string;
  repeatCustomer: boolean;
  cancellationCount: number;
  preferredServices: string[];
  savedAddresses: Address[];
  refundHistory: RefundEntry[];
  disputeHistory: string[];
  internalNotes: string[];
  joinedAt: string;
}

export interface Payment {
  id: string;
  jobId: string;
  bookingId: string;
  customerId: string;
  workerId?: string;
  amount: number;
  platformFee: number;
  workerPayout: number;
  method: "UPI" | "Card" | "Cash" | "Wallet";
  status: PaymentStatus;
  paidAt: string;
  settlementStatus: SettlementStatus;
  refundAmount: number;
}

export interface Notification {
  id: string;
  title: string;
  body: string;
  kind: NotificationKind;
  createdAt: string;
  read: boolean;
  actionLabel?: string;
  href?: string;
}

export interface ReportSummary {
  period: "Daily" | "Weekly" | "Monthly";
  bookings: number;
  completedRate: number;
  cancellationRate: number;
  grossRevenue: number;
  pendingSettlement: number;
  repeatCustomerRate: number;
  topService: string;
  topArea: string;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  avatarInitials: string;
}

export interface LiveAlert {
  id: string;
  severity: "Critical" | "High" | "Medium";
  title: string;
  description: string;
  createdAt: string;
  area: string;
  relatedJobId?: string;
}

export interface KPIStat {
  label: string;
  value: number;
  delta: number;
  format: "number" | "currency" | "minutes";
  trendLabel: string;
}
