import { maskPhoneNumber } from "@/lib/format";
import { generateJobId } from "@/lib/utils";
import type { Worker } from "@/types";

import { areaCoordinates } from "@/data/geo";

export const workers: Worker[] = [
  {
    id: "WRK-201",
    name: "Ramesh Naik",
    profileColor: "from-cyan-500 to-blue-600",
    skills: ["Leak fix", "Bathroom fitting", "Motor repair"],
    serviceCategories: ["Plumbing"],
    rating: 4.9,
    totalJobs: 382,
    completedJobs: 361,
    cancelledJobs: 9,
    availabilityStatus: "Online",
    dutyStatus: "On Duty",
    currentArea: "Koramangala",
    lastLocationUpdate: "2026-03-25T10:40:00+05:30",
    walletBalance: 12450,
    verificationStatus: "Verified",
    phone: "9845012345",
    maskedPhone: maskPhoneNumber("9845012345"),
    email: "ramesh.naik@freetedworkers.com",
    currentLocation: areaCoordinates.Koramangala,
    performance: { jobsToday: 5, avgResponseMinutes: 8, avgCompletionMinutes: 77, onTimeRate: 96 },
    attendanceLogs: [
      { date: "2026-03-25", login: "08:03", logout: "19:10", hours: 10.8 },
      { date: "2026-03-24", login: "08:11", logout: "18:34", hours: 10.2 },
      { date: "2026-03-23", login: "08:07", logout: "18:01", hours: 9.9 }
    ],
    payoutHistory: [
      { id: "PAYOUT-201-1", date: "2026-03-24T20:30:00+05:30", amount: 5200, status: "Settled" },
      { id: "PAYOUT-201-2", date: "2026-03-21T20:10:00+05:30", amount: 4680, status: "Settled" }
    ],
    assignedJobIds: [generateJobId(2), generateJobId(7)],
    complaintHistory: ["CMP-1004"],
    joinedAt: "2024-11-14T09:00:00+05:30"
  },
  {
    id: "WRK-202",
    name: "Farooq Ali",
    profileColor: "from-amber-500 to-orange-600",
    skills: ["AC servicing", "Gas refill", "PCB check"],
    serviceCategories: ["AC Service", "Appliance Repair"],
    rating: 4.8,
    totalJobs: 419,
    completedJobs: 401,
    cancelledJobs: 7,
    availabilityStatus: "Online",
    dutyStatus: "On Duty",
    currentArea: "Indiranagar",
    lastLocationUpdate: "2026-03-25T10:43:00+05:30",
    walletBalance: 15420,
    verificationStatus: "Verified",
    phone: "9845023456",
    maskedPhone: maskPhoneNumber("9845023456"),
    email: "farooq.ali@freetedworkers.com",
    currentLocation: areaCoordinates.Indiranagar,
    performance: { jobsToday: 6, avgResponseMinutes: 7, avgCompletionMinutes: 82, onTimeRate: 94 },
    attendanceLogs: [
      { date: "2026-03-25", login: "07:48", logout: "19:05", hours: 11.2 },
      { date: "2026-03-24", login: "07:55", logout: "18:40", hours: 10.7 },
      { date: "2026-03-23", login: "08:01", logout: "18:19", hours: 10.3 }
    ],
    payoutHistory: [
      { id: "PAYOUT-202-1", date: "2026-03-24T21:00:00+05:30", amount: 6100, status: "Settled" },
      { id: "PAYOUT-202-2", date: "2026-03-20T20:45:00+05:30", amount: 5780, status: "Settled" }
    ],
    assignedJobIds: [generateJobId(1), generateJobId(10)],
    complaintHistory: ["CMP-1003"],
    joinedAt: "2024-08-05T10:00:00+05:30"
  },
  {
    id: "WRK-203",
    name: "Joseph D'Souza",
    profileColor: "from-emerald-500 to-teal-600",
    skills: ["Deep cleaning", "Bathroom sanitization", "Machine polishing"],
    serviceCategories: ["Cleaning"],
    rating: 4.7,
    totalJobs: 356,
    completedJobs: 333,
    cancelledJobs: 11,
    availabilityStatus: "Online",
    dutyStatus: "On Duty",
    currentArea: "Banashankari",
    lastLocationUpdate: "2026-03-25T10:38:00+05:30",
    walletBalance: 9650,
    verificationStatus: "Verified",
    phone: "9845034567",
    maskedPhone: maskPhoneNumber("9845034567"),
    email: "joseph.dsouza@freetedworkers.com",
    currentLocation: areaCoordinates.Banashankari,
    performance: { jobsToday: 4, avgResponseMinutes: 11, avgCompletionMinutes: 128, onTimeRate: 92 },
    attendanceLogs: [
      { date: "2026-03-25", login: "08:22", logout: "18:48", hours: 10.3 },
      { date: "2026-03-24", login: "08:16", logout: "18:18", hours: 10.0 },
      { date: "2026-03-23", login: "08:12", logout: "18:12", hours: 10.0 }
    ],
    payoutHistory: [
      { id: "PAYOUT-203-1", date: "2026-03-24T20:10:00+05:30", amount: 4300, status: "Settled" },
      { id: "PAYOUT-203-2", date: "2026-03-21T20:10:00+05:30", amount: 3860, status: "Pending Settlement" }
    ],
    assignedJobIds: [generateJobId(6), generateJobId(9)],
    complaintHistory: ["CMP-1006"],
    joinedAt: "2025-01-17T09:30:00+05:30"
  },
  {
    id: "WRK-204",
    name: "Meghana S",
    profileColor: "from-fuchsia-500 to-pink-600",
    skills: ["Painting estimate", "Texture finish", "Touch-up"],
    serviceCategories: ["Painting"],
    rating: 4.6,
    totalJobs: 214,
    completedJobs: 198,
    cancelledJobs: 8,
    availabilityStatus: "Offline",
    dutyStatus: "Off Duty",
    currentArea: "HSR Layout",
    lastLocationUpdate: "2026-03-25T07:05:00+05:30",
    walletBalance: 8340,
    verificationStatus: "Verified",
    phone: "9845045678",
    maskedPhone: maskPhoneNumber("9845045678"),
    email: "meghana.s@freetedworkers.com",
    currentLocation: areaCoordinates["HSR Layout"],
    performance: { jobsToday: 1, avgResponseMinutes: 13, avgCompletionMinutes: 190, onTimeRate: 89 },
    attendanceLogs: [
      { date: "2026-03-24", login: "09:10", logout: "17:10", hours: 8.0 },
      { date: "2026-03-23", login: "09:02", logout: "18:20", hours: 9.3 },
      { date: "2026-03-22", login: "09:12", logout: "17:34", hours: 8.4 }
    ],
    payoutHistory: [
      { id: "PAYOUT-204-1", date: "2026-03-19T20:10:00+05:30", amount: 3820, status: "Settled" }
    ],
    assignedJobIds: [generateJobId(12)],
    complaintHistory: ["CMP-1005"],
    joinedAt: "2025-03-12T10:00:00+05:30"
  },
  {
    id: "WRK-205",
    name: "Kiran Patel",
    profileColor: "from-blue-500 to-indigo-600",
    skills: ["Wiring", "MCB", "Power backup diagnostics"],
    serviceCategories: ["Electrician"],
    rating: 4.8,
    totalJobs: 403,
    completedJobs: 390,
    cancelledJobs: 5,
    availabilityStatus: "Online",
    dutyStatus: "On Duty",
    currentArea: "Hebbal",
    lastLocationUpdate: "2026-03-25T10:36:00+05:30",
    walletBalance: 14980,
    verificationStatus: "Verified",
    phone: "9845056789",
    maskedPhone: maskPhoneNumber("9845056789"),
    email: "kiran.patel@freetedworkers.com",
    currentLocation: areaCoordinates.Hebbal,
    performance: { jobsToday: 4, avgResponseMinutes: 9, avgCompletionMinutes: 73, onTimeRate: 95 },
    attendanceLogs: [
      { date: "2026-03-25", login: "08:05", logout: "18:45", hours: 10.6 },
      { date: "2026-03-24", login: "08:00", logout: "18:20", hours: 10.3 },
      { date: "2026-03-23", login: "08:17", logout: "18:02", hours: 9.7 }
    ],
    payoutHistory: [
      { id: "PAYOUT-205-1", date: "2026-03-24T20:40:00+05:30", amount: 5520, status: "Settled" }
    ],
    assignedJobIds: [generateJobId(8), generateJobId(14)],
    complaintHistory: [],
    joinedAt: "2024-10-08T09:20:00+05:30"
  },
  {
    id: "WRK-206",
    name: "Naveen Kumar",
    profileColor: "from-lime-500 to-emerald-600",
    skills: ["Furniture assembly", "Cabinet fix", "Bed installation"],
    serviceCategories: ["Carpenter", "Repairing"],
    rating: 4.7,
    totalJobs: 271,
    completedJobs: 249,
    cancelledJobs: 10,
    availabilityStatus: "Online",
    dutyStatus: "On Duty",
    currentArea: "Sarjapur",
    lastLocationUpdate: "2026-03-25T10:41:00+05:30",
    walletBalance: 11890,
    verificationStatus: "Verified",
    phone: "9845067890",
    maskedPhone: maskPhoneNumber("9845067890"),
    email: "naveen.kumar@freetedworkers.com",
    currentLocation: areaCoordinates.Sarjapur,
    performance: { jobsToday: 3, avgResponseMinutes: 12, avgCompletionMinutes: 102, onTimeRate: 91 },
    attendanceLogs: [
      { date: "2026-03-25", login: "08:35", logout: "18:30", hours: 9.9 },
      { date: "2026-03-24", login: "08:20", logout: "18:00", hours: 9.7 }
    ],
    payoutHistory: [
      { id: "PAYOUT-206-1", date: "2026-03-24T20:25:00+05:30", amount: 4810, status: "Settled" }
    ],
    assignedJobIds: [generateJobId(4), generateJobId(15)],
    complaintHistory: ["CMP-1002"],
    joinedAt: "2025-02-01T09:00:00+05:30"
  },
  {
    id: "WRK-207",
    name: "Srikanth Reddy",
    profileColor: "from-sky-500 to-cyan-600",
    skills: ["Packing", "Loading", "Crew lead"],
    serviceCategories: ["Shifting"],
    rating: 4.8,
    totalJobs: 187,
    completedJobs: 178,
    cancelledJobs: 3,
    availabilityStatus: "Offline",
    dutyStatus: "Off Duty",
    currentArea: "JP Nagar",
    lastLocationUpdate: "2026-03-24T20:10:00+05:30",
    walletBalance: 7600,
    verificationStatus: "Verified",
    phone: "9845078901",
    maskedPhone: maskPhoneNumber("9845078901"),
    email: "srikanth.reddy@freetedworkers.com",
    currentLocation: areaCoordinates["JP Nagar"],
    performance: { jobsToday: 0, avgResponseMinutes: 15, avgCompletionMinutes: 220, onTimeRate: 93 },
    attendanceLogs: [
      { date: "2026-03-24", login: "07:10", logout: "17:20", hours: 10.2 },
      { date: "2026-03-23", login: "07:05", logout: "18:14", hours: 11.2 }
    ],
    payoutHistory: [
      { id: "PAYOUT-207-1", date: "2026-03-22T20:40:00+05:30", amount: 6840, status: "Settled" }
    ],
    assignedJobIds: [generateJobId(5)],
    complaintHistory: ["CMP-1001"],
    joinedAt: "2025-04-21T08:45:00+05:30"
  },
  {
    id: "WRK-208",
    name: "Lavanya G",
    profileColor: "from-rose-500 to-pink-600",
    skills: ["RO repair", "Washing machine", "Microwave inspection"],
    serviceCategories: ["Appliance Repair"],
    rating: 4.9,
    totalJobs: 338,
    completedJobs: 325,
    cancelledJobs: 4,
    availabilityStatus: "Online",
    dutyStatus: "On Duty",
    currentArea: "Whitefield",
    lastLocationUpdate: "2026-03-25T10:44:00+05:30",
    walletBalance: 14210,
    verificationStatus: "Verified",
    phone: "9845089012",
    maskedPhone: maskPhoneNumber("9845089012"),
    email: "lavanya.g@freetedworkers.com",
    currentLocation: areaCoordinates.Whitefield,
    performance: { jobsToday: 5, avgResponseMinutes: 8, avgCompletionMinutes: 88, onTimeRate: 97 },
    attendanceLogs: [
      { date: "2026-03-25", login: "08:12", logout: "18:52", hours: 10.7 },
      { date: "2026-03-24", login: "08:03", logout: "18:28", hours: 10.4 }
    ],
    payoutHistory: [
      { id: "PAYOUT-208-1", date: "2026-03-24T20:50:00+05:30", amount: 5960, status: "Settled" }
    ],
    assignedJobIds: [generateJobId(3), generateJobId(11)],
    complaintHistory: [],
    joinedAt: "2024-12-18T09:10:00+05:30"
  },
  {
    id: "WRK-209",
    name: "Pooja Menon",
    profileColor: "from-violet-500 to-indigo-600",
    skills: ["Escalation coverage", "Quality audit", "Senior cleaner"],
    serviceCategories: ["Cleaning", "Repairing"],
    rating: 4.5,
    totalJobs: 148,
    completedJobs: 135,
    cancelledJobs: 9,
    availabilityStatus: "Online",
    dutyStatus: "On Duty",
    currentArea: "Electronic City",
    lastLocationUpdate: "2026-03-25T10:29:00+05:30",
    walletBalance: 6890,
    verificationStatus: "Pending Review",
    phone: "9845090123",
    maskedPhone: maskPhoneNumber("9845090123"),
    email: "pooja.menon@freetedworkers.com",
    currentLocation: areaCoordinates["Electronic City"],
    performance: { jobsToday: 2, avgResponseMinutes: 16, avgCompletionMinutes: 134, onTimeRate: 84 },
    attendanceLogs: [
      { date: "2026-03-25", login: "08:48", logout: "17:50", hours: 9.0 },
      { date: "2026-03-24", login: "08:40", logout: "17:40", hours: 9.0 }
    ],
    payoutHistory: [
      { id: "PAYOUT-209-1", date: "2026-03-24T20:00:00+05:30", amount: 3380, status: "On Hold" }
    ],
    assignedJobIds: [generateJobId(13)],
    complaintHistory: ["CMP-1006"],
    joinedAt: "2025-06-11T09:00:00+05:30"
  },
  {
    id: "WRK-210",
    name: "Anil Hegde",
    profileColor: "from-zinc-500 to-slate-600",
    skills: ["Site audit", "Multi-skill handyman", "Lock repair"],
    serviceCategories: ["Repairing", "Plumbing", "Electrician"],
    rating: 4.6,
    totalJobs: 289,
    completedJobs: 270,
    cancelledJobs: 12,
    availabilityStatus: "Offline",
    dutyStatus: "Off Duty",
    currentArea: "Yelahanka",
    lastLocationUpdate: "2026-03-25T06:58:00+05:30",
    walletBalance: 9130,
    verificationStatus: "Verified",
    phone: "9845001234",
    maskedPhone: maskPhoneNumber("9845001234"),
    email: "anil.hegde@freetedworkers.com",
    currentLocation: areaCoordinates.Yelahanka,
    performance: { jobsToday: 1, avgResponseMinutes: 13, avgCompletionMinutes: 98, onTimeRate: 90 },
    attendanceLogs: [
      { date: "2026-03-24", login: "08:20", logout: "18:10", hours: 9.8 },
      { date: "2026-03-23", login: "08:08", logout: "18:15", hours: 10.1 }
    ],
    payoutHistory: [
      { id: "PAYOUT-210-1", date: "2026-03-22T20:20:00+05:30", amount: 4410, status: "Settled" }
    ],
    assignedJobIds: [generateJobId(16)],
    complaintHistory: [],
    joinedAt: "2025-01-08T09:00:00+05:30"
  }
];
