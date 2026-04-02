import type { AdminUser, KPIStat, LiveAlert, Notification, ReportSummary } from "@/types";

import { bookings } from "@/data/bookings";
import { complaints } from "@/data/complaints";
import { workers } from "@/data/workers";
import { generateJobId } from "@/lib/utils";

export const notifications: Notification[] = [
  {
    id: "NTF-1",
    title: "Emergency plumbing booking in Koramangala",
    body: "New emergency leak-fix request needs manual queue watch because all nearby plumbers are occupied.",
    kind: "Alert",
    createdAt: "2026-03-25T10:18:00+05:30",
    read: false,
    actionLabel: "View booking",
    href: `/bookings/${generateJobId(2)}`
  },
  {
    id: "NTF-2",
    title: "Delayed shifting crew needs backup",
    body: "Operations requested backup support to protect SLA for Sana Khan's move.",
    kind: "Support",
    createdAt: "2026-03-25T10:10:00+05:30",
    read: false,
    actionLabel: "Open complaint",
    href: "/support"
  },
  {
    id: "NTF-3",
    title: "Pending settlements crossed ₹18,000",
    body: "Finance queue should reconcile today's pending worker settlements before 7 PM.",
    kind: "Finance",
    createdAt: "2026-03-25T09:40:00+05:30",
    read: false,
    actionLabel: "Review payments",
    href: "/payments"
  },
  {
    id: "NTF-4",
    title: "Quality revisit recommended for Sarjapur villa",
    body: "Checklist anomaly detected during cleaning job FTS-2026-00013.",
    kind: "Alert",
    createdAt: "2026-03-25T09:22:00+05:30",
    read: false,
    actionLabel: "Open job",
    href: `/bookings/${generateJobId(13)}`
  },
  {
    id: "NTF-5",
    title: "Weekly revenue target at 82%",
    body: "Current weekly collection is pacing slightly ahead of last week's same-day benchmark.",
    kind: "Success",
    createdAt: "2026-03-25T08:45:00+05:30",
    read: true,
    actionLabel: "View earnings",
    href: "/earnings"
  },
  {
    id: "NTF-6",
    title: "Masked calling active by default",
    body: "Customer numbers remain hidden from providers across live assignments and call actions.",
    kind: "Info",
    createdAt: "2026-03-25T08:00:00+05:30",
    read: true,
    actionLabel: "Review settings",
    href: "/settings"
  }
];

export const reportSummaries: ReportSummary[] = [
  { period: "Daily", bookings: 128, completedRate: 88, cancellationRate: 4.7, grossRevenue: 186400, pendingSettlement: 28400, repeatCustomerRate: 61, topService: "Cleaning", topArea: "Koramangala" },
  { period: "Weekly", bookings: 812, completedRate: 91, cancellationRate: 4.1, grossRevenue: 1065000, pendingSettlement: 124800, repeatCustomerRate: 59, topService: "AC Service", topArea: "Whitefield" },
  { period: "Monthly", bookings: 3198, completedRate: 92, cancellationRate: 3.8, grossRevenue: 4280000, pendingSettlement: 412000, repeatCustomerRate: 57, topService: "Plumbing", topArea: "HSR Layout" }
];

export const dashboardKpis: KPIStat[] = [
  { label: "Total Bookings", value: 3198, delta: 12.4, format: "number", trendLabel: "vs last month" },
  { label: "Today Bookings", value: 128, delta: 8.1, format: "number", trendLabel: "vs yesterday" },
  { label: "Pending Bookings", value: 19, delta: -6.5, format: "number", trendLabel: "dispatch backlog" },
  { label: "Assigned Bookings", value: 37, delta: 5.8, format: "number", trendLabel: "queue coverage" },
  { label: "In Progress Jobs", value: 14, delta: 3.2, format: "number", trendLabel: "live jobs" },
  { label: "Completed Today", value: 84, delta: 10.6, format: "number", trendLabel: "today close rate" },
  { label: "Cancelled Today", value: 5, delta: -1.3, format: "number", trendLabel: "cancellations" },
  { label: "Active Workers", value: 128, delta: 4.4, format: "number", trendLabel: "currently online" },
  { label: "Offline Workers", value: 42, delta: -2.8, format: "number", trendLabel: "resting pool" },
  { label: "Today Revenue", value: 186400, delta: 9.9, format: "currency", trendLabel: "gross today" },
  { label: "Weekly Revenue", value: 1065000, delta: 6.8, format: "currency", trendLabel: "current week" },
  { label: "Monthly Revenue", value: 4280000, delta: 14.2, format: "currency", trendLabel: "rolling 30 days" },
  { label: "Pending Payments", value: 18400, delta: -4.1, format: "currency", trendLabel: "awaiting capture" },
  { label: "Avg Response Time", value: 11, delta: -7.5, format: "minutes", trendLabel: "dispatch to accept" },
  { label: "Avg Completion Time", value: 97, delta: -3.2, format: "minutes", trendLabel: "job close cycle" }
];

export const bookingTrendData = [
  { day: "Mon", bookings: 92, emergency: 10, completed: 78 },
  { day: "Tue", bookings: 101, emergency: 11, completed: 84 },
  { day: "Wed", bookings: 112, emergency: 14, completed: 96 },
  { day: "Thu", bookings: 98, emergency: 9, completed: 83 },
  { day: "Fri", bookings: 128, emergency: 16, completed: 104 },
  { day: "Sat", bookings: 146, emergency: 18, completed: 121 },
  { day: "Sun", bookings: 139, emergency: 13, completed: 116 }
];

export const revenueTrendData = [
  { label: "Week 1", revenue: 824000, payouts: 554000 },
  { label: "Week 2", revenue: 912000, payouts: 608000 },
  { label: "Week 3", revenue: 1004000, payouts: 664000 },
  { label: "Week 4", revenue: 1065000, payouts: 708000 }
];

export const serviceBreakdownData = [
  { name: "Plumbing", value: 22, fill: "#0891b2" },
  { name: "Cleaning", value: 18, fill: "#10b981" },
  { name: "AC Service", value: 16, fill: "#f59e0b" },
  { name: "Electrician", value: 14, fill: "#3b82f6" },
  { name: "Appliance Repair", value: 12, fill: "#ec4899" },
  { name: "Carpenter", value: 8, fill: "#8b5cf6" },
  { name: "Shifting", value: 5, fill: "#f97316" },
  { name: "Painting", value: 3, fill: "#14b8a6" },
  { name: "Repairing", value: 2, fill: "#64748b" }
];

export const areaDemandData = [
  { area: "Koramangala", demand: 86, avgETA: 12 },
  { area: "Indiranagar", demand: 78, avgETA: 14 },
  { area: "Whitefield", demand: 74, avgETA: 18 },
  { area: "HSR Layout", demand: 68, avgETA: 16 },
  { area: "Sarjapur", demand: 55, avgETA: 19 },
  { area: "JP Nagar", demand: 49, avgETA: 21 }
];

export const liveAlerts: LiveAlert[] = [
  {
    id: "ALT-1",
    severity: "Critical",
    title: "Emergency leak fix still in active service",
    description: "Job FTS-2026-00002 has exceeded its original 60-minute completion estimate.",
    createdAt: "2026-03-25T10:32:00+05:30",
    area: "Koramangala",
    relatedJobId: generateJobId(2)
  },
  {
    id: "ALT-2",
    severity: "High",
    title: "Shifting SLA breach",
    description: "Crew delay for Sana Khan requires a backup truck standby and proactive support updates.",
    createdAt: "2026-03-25T10:10:00+05:30",
    area: "JP Nagar",
    relatedJobId: generateJobId(5)
  },
  {
    id: "ALT-3",
    severity: "Medium",
    title: "Quality audit suggested",
    description: "Sarjapur villa cleaning checklist has missing completion markers.",
    createdAt: "2026-03-25T10:06:00+05:30",
    area: "Sarjapur",
    relatedJobId: generateJobId(13)
  }
];

export const adminUsers: AdminUser[] = [
  { id: "ADM-1", name: "Naina Kapoor", email: "naina@freeted.com", role: "Super Admin", avatarInitials: "NK" },
  { id: "ADM-2", name: "Rohit Malhotra", email: "rohit@freeted.com", role: "Operations Manager", avatarInitials: "RM" },
  { id: "ADM-3", name: "Vandana Iqbal", email: "vandana@freeted.com", role: "Finance Manager", avatarInitials: "VI" }
];

export const topWorkers = workers
  .filter((worker) => worker.availabilityStatus === "Online")
  .sort((a, b) => b.rating - a.rating)
  .slice(0, 5);

export const delayedJobs = bookings.filter((booking) => booking.workerStatus === "Delayed");
export const lowRatedWorkers = workers.filter((worker) => worker.rating <= 4.6);
export const recentComplaints = complaints.slice(0, 4);
export const recentBookings = bookings.slice(0, 6);

