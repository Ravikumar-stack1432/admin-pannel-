import { maskPhoneNumber } from "@/lib/format";
import type { Customer } from "@/types";

const customerSeed: Array<Omit<Customer, "maskedPhone">> = [
  {
    id: "CUS-1001",
    name: "Aarav Mehta",
    phone: "9876513210",
    email: "aarav.mehta@freeteddemo.com",
    area: "Indiranagar",
    city: "Bengaluru",
    totalBookings: 12,
    totalSpend: 18640,
    lastBookingDate: "2026-03-25T09:15:00+05:30",
    repeatCustomer: true,
    cancellationCount: 1,
    preferredServices: ["AC Service", "Electrician"],
    refundHistory: [{ id: "RF-1001", amount: 299, date: "2026-02-02T12:00:00+05:30", reason: "Duplicate charge" }],
    disputeHistory: ["CMP-1004"],
    internalNotes: ["Prefers morning slots before 11:00 AM.", "High NPS promoter after AC repair."],
    joinedAt: "2025-10-18T10:00:00+05:30",
    savedAddresses: [
      {
        line1: "42, 6th Main",
        landmark: "Near BDA Complex",
        area: "Indiranagar",
        city: "Bengaluru",
        pincode: "560038"
      }
    ]
  },
  {
    id: "CUS-1002",
    name: "Ishita Rao",
    phone: "9812319087",
    email: "ishita.rao@freeteddemo.com",
    area: "Koramangala",
    city: "Bengaluru",
    totalBookings: 8,
    totalSpend: 9630,
    lastBookingDate: "2026-03-25T08:50:00+05:30",
    repeatCustomer: true,
    cancellationCount: 0,
    preferredServices: ["Cleaning", "Plumbing"],
    refundHistory: [],
    disputeHistory: ["CMP-1002"],
    internalNotes: ["Building security requires OTP before worker entry."],
    joinedAt: "2025-11-09T13:00:00+05:30",
    savedAddresses: [
      {
        line1: "91, 4th Block",
        landmark: "Opp. Park Square",
        area: "Koramangala",
        city: "Bengaluru",
        pincode: "560034"
      }
    ]
  },
  {
    id: "CUS-1003",
    name: "Ritika Sharma",
    phone: "9888823412",
    email: "ritika.sharma@freeteddemo.com",
    area: "HSR Layout",
    city: "Bengaluru",
    totalBookings: 5,
    totalSpend: 6510,
    lastBookingDate: "2026-03-24T17:40:00+05:30",
    repeatCustomer: true,
    cancellationCount: 2,
    preferredServices: ["Painting", "Carpenter"],
    refundHistory: [{ id: "RF-1002", amount: 1200, date: "2026-01-17T16:00:00+05:30", reason: "Partial scope reduction" }],
    disputeHistory: ["CMP-1005"],
    internalNotes: ["Requested noise-free work window after 2 PM."],
    joinedAt: "2025-09-28T11:15:00+05:30",
    savedAddresses: [
      {
        line1: "17, 19th Main",
        landmark: "Near BDA Park",
        area: "HSR Layout",
        city: "Bengaluru",
        pincode: "560102"
      }
    ]
  },
  {
    id: "CUS-1004",
    name: "Nikhil Verma",
    phone: "9822045678",
    email: "nikhil.verma@freeteddemo.com",
    area: "Whitefield",
    city: "Bengaluru",
    totalBookings: 3,
    totalSpend: 4320,
    lastBookingDate: "2026-03-23T11:30:00+05:30",
    repeatCustomer: false,
    cancellationCount: 0,
    preferredServices: ["Appliance Repair"],
    refundHistory: [],
    disputeHistory: [],
    internalNotes: ["Mostly weekend bookings."],
    joinedAt: "2026-01-16T09:30:00+05:30",
    savedAddresses: [
      {
        line1: "A-1204, Palm Meadows",
        landmark: "Near Hope Farm",
        area: "Whitefield",
        city: "Bengaluru",
        pincode: "560066"
      }
    ]
  },
  {
    id: "CUS-1005",
    name: "Sana Khan",
    phone: "9890044100",
    email: "sana.khan@freeteddemo.com",
    area: "JP Nagar",
    city: "Bengaluru",
    totalBookings: 7,
    totalSpend: 10920,
    lastBookingDate: "2026-03-25T07:40:00+05:30",
    repeatCustomer: true,
    cancellationCount: 1,
    preferredServices: ["Shifting", "Cleaning"],
    refundHistory: [],
    disputeHistory: ["CMP-1001"],
    internalNotes: ["Needs masked-call only communication; privacy sensitive profile."],
    joinedAt: "2025-12-02T15:30:00+05:30",
    savedAddresses: [
      {
        line1: "21, 2nd Phase",
        landmark: "Near Metro Pillar 61",
        area: "JP Nagar",
        city: "Bengaluru",
        pincode: "560078"
      }
    ]
  },
  {
    id: "CUS-1006",
    name: "Harshad Iyer",
    phone: "9845120034",
    email: "harshad.iyer@freeteddemo.com",
    area: "Yelahanka",
    city: "Bengaluru",
    totalBookings: 4,
    totalSpend: 4890,
    lastBookingDate: "2026-03-24T14:25:00+05:30",
    repeatCustomer: false,
    cancellationCount: 0,
    preferredServices: ["Plumbing", "Repairing"],
    refundHistory: [],
    disputeHistory: [],
    internalNotes: ["Gated community visitor pass required."],
    joinedAt: "2026-01-28T10:20:00+05:30",
    savedAddresses: [
      {
        line1: "C-904, Prestige Monte Carlo",
        landmark: "Bellary Road",
        area: "Yelahanka",
        city: "Bengaluru",
        pincode: "560064"
      }
    ]
  },
  {
    id: "CUS-1007",
    name: "Devika Bansal",
    phone: "9800032187",
    email: "devika.bansal@freeteddemo.com",
    area: "Sarjapur",
    city: "Bengaluru",
    totalBookings: 9,
    totalSpend: 17140,
    lastBookingDate: "2026-03-25T06:50:00+05:30",
    repeatCustomer: true,
    cancellationCount: 1,
    preferredServices: ["Cleaning", "Carpenter"],
    refundHistory: [],
    disputeHistory: ["CMP-1006"],
    internalNotes: ["VIP enterprise referral account."],
    joinedAt: "2025-08-19T12:20:00+05:30",
    savedAddresses: [
      {
        line1: "Villa 9, Greenwood",
        landmark: "Near Decathlon",
        area: "Sarjapur",
        city: "Bengaluru",
        pincode: "562125"
      }
    ]
  },
  {
    id: "CUS-1008",
    name: "Pranav Kulkarni",
    phone: "9866021980",
    email: "pranav.kulkarni@freeteddemo.com",
    area: "Hebbal",
    city: "Bengaluru",
    totalBookings: 6,
    totalSpend: 7380,
    lastBookingDate: "2026-03-22T18:05:00+05:30",
    repeatCustomer: true,
    cancellationCount: 0,
    preferredServices: ["Electrician", "Appliance Repair"],
    refundHistory: [],
    disputeHistory: [],
    internalNotes: ["Works night shift; prefer daytime updates via app only."],
    joinedAt: "2025-11-28T09:40:00+05:30",
    savedAddresses: [
      {
        line1: "Tower 3, Embassy Lake",
        landmark: "Near Manyata Tech Park",
        area: "Hebbal",
        city: "Bengaluru",
        pincode: "560024"
      }
    ]
  },
  {
    id: "CUS-1009",
    name: "Maya Thomas",
    phone: "9818094421",
    email: "maya.thomas@freeteddemo.com",
    area: "Banashankari",
    city: "Bengaluru",
    totalBookings: 11,
    totalSpend: 15090,
    lastBookingDate: "2026-03-25T10:25:00+05:30",
    repeatCustomer: true,
    cancellationCount: 1,
    preferredServices: ["Cleaning", "Painting"],
    refundHistory: [{ id: "RF-1003", amount: 450, date: "2026-02-27T14:00:00+05:30", reason: "Delay compensation" }],
    disputeHistory: [],
    internalNotes: ["Prefers female support executive for complaint calls."],
    joinedAt: "2025-07-11T14:10:00+05:30",
    savedAddresses: [
      {
        line1: "54, 5th Stage",
        landmark: "Near PES College",
        area: "Banashankari",
        city: "Bengaluru",
        pincode: "560085"
      }
    ]
  },
  {
    id: "CUS-1010",
    name: "Rahul Sethi",
    phone: "9870098765",
    email: "rahul.sethi@freeteddemo.com",
    area: "Electronic City",
    city: "Bengaluru",
    totalBookings: 4,
    totalSpend: 5810,
    lastBookingDate: "2026-03-24T10:10:00+05:30",
    repeatCustomer: false,
    cancellationCount: 1,
    preferredServices: ["AC Service", "Appliance Repair"],
    refundHistory: [],
    disputeHistory: ["CMP-1003"],
    internalNotes: ["Corporate apartment booking; GST invoice usually needed."],
    joinedAt: "2026-02-07T17:15:00+05:30",
    savedAddresses: [
      {
        line1: "F-808, Neotown",
        landmark: "Phase 1",
        area: "Electronic City",
        city: "Bengaluru",
        pincode: "560100"
      }
    ]
  }
];

export const customers: Customer[] = customerSeed.map((customer) => ({
  ...customer,
  maskedPhone: maskPhoneNumber(customer.phone)
}));
