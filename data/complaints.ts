import { generateJobId } from "@/lib/utils";
import type { Complaint } from "@/types";

export const complaints: Complaint[] = [
  {
    id: "CMP-1001",
    jobId: generateJobId(5),
    customerId: "CUS-1005",
    workerId: "WRK-207",
    category: "Crew delay",
    status: "Escalated",
    priority: "High",
    summary: "Shifting crew arrived 42 minutes later than committed ETA.",
    createdAt: "2026-03-25T08:14:00+05:30",
    lastUpdated: "2026-03-25T09:22:00+05:30",
    owner: "Support pod B",
    resolutionETA: "2026-03-25T11:15:00+05:30",
    notes: ["Apology credit under review.", "Ops manager asked dispatcher for replacement standby."]
  },
  {
    id: "CMP-1002",
    jobId: generateJobId(15),
    customerId: "CUS-1002",
    workerId: "WRK-206",
    category: "Behavior",
    status: "Open",
    priority: "Medium",
    summary: "Customer requested call recording review for carpenter behavior.",
    createdAt: "2026-03-24T18:42:00+05:30",
    lastUpdated: "2026-03-25T09:05:00+05:30",
    owner: "Support pod A",
    resolutionETA: "2026-03-25T14:30:00+05:30",
    notes: ["Protected call log shared with QA.", "Worker temporarily blocked from reassignment."]
  },
  {
    id: "CMP-1003",
    jobId: generateJobId(10),
    customerId: "CUS-1010",
    workerId: "WRK-202",
    category: "Invoice mismatch",
    status: "In Review",
    priority: "Medium",
    summary: "Customer requested GST invoice with updated company name.",
    createdAt: "2026-03-24T12:14:00+05:30",
    lastUpdated: "2026-03-25T08:40:00+05:30",
    owner: "Finance desk",
    resolutionETA: "2026-03-25T12:00:00+05:30",
    notes: ["Invoice regenerated in finance queue."]
  },
  {
    id: "CMP-1004",
    jobId: generateJobId(7),
    customerId: "CUS-1001",
    workerId: "WRK-201",
    category: "Parts quality",
    status: "Resolved",
    priority: "Low",
    summary: "Customer asked for premium pipe fitting instead of standard replacement.",
    createdAt: "2026-03-21T16:20:00+05:30",
    lastUpdated: "2026-03-22T10:10:00+05:30",
    owner: "Support pod C",
    resolutionETA: "2026-03-22T10:00:00+05:30",
    notes: ["Upgrade difference collected via UPI.", "Ticket closed after QA confirmation."]
  },
  {
    id: "CMP-1005",
    jobId: generateJobId(12),
    customerId: "CUS-1003",
    workerId: "WRK-204",
    category: "Reschedule request",
    status: "Resolved",
    priority: "Low",
    summary: "Painting inspection moved to post-lunch per customer availability.",
    createdAt: "2026-03-23T09:32:00+05:30",
    lastUpdated: "2026-03-23T12:15:00+05:30",
    owner: "Support pod D",
    resolutionETA: "2026-03-23T12:00:00+05:30",
    notes: ["Updated slot without SLA breach."]
  },
  {
    id: "CMP-1006",
    jobId: generateJobId(13),
    customerId: "CUS-1007",
    workerId: "WRK-209",
    category: "Service quality",
    status: "Open",
    priority: "High",
    summary: "Customer reported incomplete deep-cleaning checklist in villa ground floor.",
    createdAt: "2026-03-25T09:05:00+05:30",
    lastUpdated: "2026-03-25T10:12:00+05:30",
    owner: "Quality desk",
    resolutionETA: "2026-03-25T12:30:00+05:30",
    notes: ["Revisit crew tentatively blocked for 11:45 AM.", "Photo proof requested."]
  }
];

