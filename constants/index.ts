import {
  Activity,
  Bell,
  BriefcaseBusiness,
  CreditCard,
  Gauge,
  MapPinned,
  MessageSquareWarning,
  ReceiptIndianRupee,
  Settings2,
  ShieldCheck,
  UserSquare2,
  Users,
  Wrench
} from "lucide-react";

import type {
  AdminRole,
  BookingStatus,
  PaymentStatus,
  Permission,
  Service,
  ServiceCategory,
  WorkerAvailability,
  WorkerProgressStatus
} from "@/types";

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  "Plumbing",
  "Electrician",
  "Shifting",
  "Cleaning",
  "Repairing",
  "Painting",
  "AC Service",
  "Carpenter",
  "Appliance Repair"
];

export const SERVICES: Service[] = [
  {
    id: "svc-plumbing",
    name: "Plumbing",
    category: "Plumbing",
    subServices: ["Leak Fix", "Pipe Replacement", "Bathroom Fitting", "Water Tank Cleaning"],
    basePrice: 299,
    averageDurationMinutes: 90,
    slaLabel: "Technician assigned within 12 min"
  },
  {
    id: "svc-electrician",
    name: "Electrician",
    category: "Electrician",
    subServices: ["Fan Installation", "Wiring Repair", "MCB Replacement", "Switchboard Service"],
    basePrice: 349,
    averageDurationMinutes: 75,
    slaLabel: "Electrician en route within 15 min"
  },
  {
    id: "svc-shifting",
    name: "Shifting",
    category: "Shifting",
    subServices: ["1 BHK Shifting", "2 BHK Shifting", "Office Move", "Packing + Unpacking"],
    basePrice: 1499,
    averageDurationMinutes: 240,
    slaLabel: "Crew confirmation within 20 min"
  },
  {
    id: "svc-cleaning",
    name: "Cleaning",
    category: "Cleaning",
    subServices: ["Deep Home Cleaning", "Kitchen Cleaning", "Bathroom Cleaning", "Sofa Shampooing"],
    basePrice: 699,
    averageDurationMinutes: 180,
    slaLabel: "Crew scheduling confirmation in 10 min"
  },
  {
    id: "svc-repairing",
    name: "Repairing",
    category: "Repairing",
    subServices: ["General Maintenance", "Wall Fixture Repair", "Door Repair", "Lock Repair"],
    basePrice: 399,
    averageDurationMinutes: 110,
    slaLabel: "Repair pro call-back within 8 min"
  },
  {
    id: "svc-painting",
    name: "Painting",
    category: "Painting",
    subServices: ["Room Painting", "Texture Finish", "Touch-up Visit", "Full Home Estimate"],
    basePrice: 2499,
    averageDurationMinutes: 300,
    slaLabel: "Estimator allocation within 25 min"
  },
  {
    id: "svc-ac",
    name: "AC Service",
    category: "AC Service",
    subServices: ["Split AC Service", "Gas Refill", "AC Installation", "AC Repair"],
    basePrice: 499,
    averageDurationMinutes: 100,
    slaLabel: "Cooling specialist assigned in 14 min"
  },
  {
    id: "svc-carpenter",
    name: "Carpenter",
    category: "Carpenter",
    subServices: ["Furniture Repair", "Modular Fix", "Bed Installation", "Cabinet Alignment"],
    basePrice: 449,
    averageDurationMinutes: 120,
    slaLabel: "Carpenter assigned within 18 min"
  },
  {
    id: "svc-appliance",
    name: "Appliance Repair",
    category: "Appliance Repair",
    subServices: ["Washing Machine Repair", "Refrigerator Repair", "Microwave Repair", "RO Service"],
    basePrice: 549,
    averageDurationMinutes: 130,
    slaLabel: "Expert contact within 10 min"
  }
];

export const BOOKING_STATUSES: BookingStatus[] = [
  "Pending",
  "Assigned",
  "In Progress",
  "Completed",
  "Cancelled"
];

export const PAYMENT_STATUSES: PaymentStatus[] = [
  "Payment Pending",
  "Paid",
  "Refunded",
  "Partially Refunded"
];

export const WORKER_PROGRESS_STATUSES: WorkerProgressStatus[] = [
  "Unassigned",
  "Assigned",
  "En Route",
  "Reached",
  "Working",
  "Delayed",
  "Completed"
];

export const WORKER_AVAILABILITY: WorkerAvailability[] = ["Online", "Offline"];

export const ADMIN_ROLES: AdminRole[] = [
  "Super Admin",
  "Admin",
  "Operations Manager",
  "Dispatcher",
  "Finance Manager",
  "Support Executive",
  "Read-only Analyst"
];

export const PERMISSIONS_BY_ROLE: Record<AdminRole, Permission[]> = {
  "Super Admin": [
    "view_dashboard",
    "view_live_operations",
    "view_bookings",
    "assign_worker",
    "reassign_worker",
    "update_booking_status",
    "cancel_booking",
    "process_refund",
    "view_workers",
    "edit_worker",
    "view_customers",
    "view_payments",
    "manage_settlements",
    "view_reports",
    "export_reports",
    "manage_support",
    "manage_notifications",
    "manage_roles",
    "manage_settings"
  ],
  Admin: [
    "view_dashboard",
    "view_live_operations",
    "view_bookings",
    "assign_worker",
    "reassign_worker",
    "update_booking_status",
    "cancel_booking",
    "view_workers",
    "edit_worker",
    "view_customers",
    "view_payments",
    "view_reports",
    "export_reports",
    "manage_support",
    "manage_notifications",
    "manage_settings"
  ],
  "Operations Manager": [
    "view_dashboard",
    "view_live_operations",
    "view_bookings",
    "assign_worker",
    "reassign_worker",
    "update_booking_status",
    "view_workers",
    "edit_worker",
    "view_customers",
    "view_reports",
    "manage_notifications"
  ],
  Dispatcher: [
    "view_dashboard",
    "view_live_operations",
    "view_bookings",
    "assign_worker",
    "reassign_worker",
    "update_booking_status",
    "view_workers",
    "view_customers",
    "manage_notifications"
  ],
  "Finance Manager": [
    "view_dashboard",
    "view_bookings",
    "view_customers",
    "view_payments",
    "manage_settlements",
    "process_refund",
    "view_reports",
    "export_reports"
  ],
  "Support Executive": [
    "view_dashboard",
    "view_bookings",
    "view_workers",
    "view_customers",
    "manage_support",
    "manage_notifications"
  ],
  "Read-only Analyst": [
    "view_dashboard",
    "view_bookings",
    "view_workers",
    "view_customers",
    "view_payments",
    "view_reports"
  ]
};

export const STATUS_STYLES: Record<
  BookingStatus | PaymentStatus | WorkerProgressStatus | WorkerAvailability,
  string
> = {
  Pending:
    "border-yellow-500/30 bg-yellow-500/10 text-yellow-700 dark:text-yellow-300",
  Assigned: "border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300",
  "In Progress":
    "border-violet-500/30 bg-violet-500/10 text-violet-700 dark:text-violet-300",
  Completed:
    "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  Cancelled: "border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300",
  "Payment Pending":
    "border-orange-500/30 bg-orange-500/10 text-orange-700 dark:text-orange-300",
  Paid: "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  Refunded: "border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300",
  "Partially Refunded":
    "border-fuchsia-500/30 bg-fuchsia-500/10 text-fuchsia-700 dark:text-fuchsia-300",
  Unassigned: "border-slate-500/30 bg-slate-500/10 text-slate-700 dark:text-slate-300",
  "En Route": "border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300",
  Reached: "border-cyan-500/30 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300",
  Working: "border-violet-500/30 bg-violet-500/10 text-violet-700 dark:text-violet-300",
  Delayed: "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300",
  Online: "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  Offline: "border-slate-500/30 bg-slate-500/10 text-slate-700 dark:text-slate-300"
};

export const ADMIN_MENU = [
  {
    section: "Operations",
    items: [
      { title: "Dashboard", href: "/dashboard", icon: Gauge },
      { title: "Live Bookings", href: "/live-bookings", icon: Activity },
      { title: "All Bookings", href: "/bookings", icon: BriefcaseBusiness },
      { title: "Assignments", href: "/assignments", icon: Wrench },
      { title: "Live Map", href: "/live-map", icon: MapPinned }
    ]
  },
  {
    section: "People",
    items: [
      { title: "Workers", href: "/workers", icon: Users },
      { title: "Customers", href: "/customers", icon: UserSquare2 },
      { title: "Support", href: "/support", icon: MessageSquareWarning }
    ]
  },
  {
    section: "Finance & Admin",
    items: [
      { title: "Payments", href: "/payments", icon: CreditCard },
      { title: "Earnings", href: "/earnings", icon: ReceiptIndianRupee },
      { title: "Reports", href: "/reports", icon: Bell },
      { title: "Notifications", href: "/notifications", icon: Bell },
      { title: "Roles", href: "/roles", icon: ShieldCheck },
      { title: "Settings", href: "/settings", icon: Settings2 }
    ]
  }
] as const;
