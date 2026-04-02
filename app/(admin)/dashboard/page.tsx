"use client";

import Link from "next/link";
import {
  Activity,
  AlertTriangle,
  BellRing,
  BriefcaseBusiness,
  Clock3,
  CreditCard,
  IndianRupee,
  MapPinned,
  Receipt,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  UserRoundCheck,
  Users,
  Wrench
} from "lucide-react";
import { motion } from "framer-motion";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";

import {
  areaDemandData,
  bookingTrendData,
  dashboardKpis,
  delayedJobs,
  liveAlerts,
  recentBookings,
  recentComplaints,
  revenueTrendData,
  serviceBreakdownData,
  topWorkers
} from "@/data";
import { formatCompactNumber, formatCurrency, formatDateTime } from "@/lib/format";
import { ChartShell } from "@/components/shared/chart-shell";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";

const statIcons = [
  BriefcaseBusiness,
  Activity,
  AlertTriangle,
  UserRoundCheck,
  Wrench,
  ShieldCheck,
  AlertTriangle,
  Users,
  Users,
  IndianRupee,
  TrendingUp,
  Receipt,
  CreditCard,
  Clock3,
  Clock3
];

function formatStatValue(value: number, format: (typeof dashboardKpis)[number]["format"]) {
  if (format === "currency") return formatCurrency(value);
  if (format === "minutes") return `${value} min`;
  return formatCompactNumber(value);
}

export default function DashboardPage() {
  const lowRatedJobSignals = bookingsWithLowRatedWorkers();

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Operations"
        title="Control Center Dashboard"
        description="Monitor bookings, workforce movement, protected customer communication, and revenue health from one polished operations cockpit."
        badge="Live mock telemetry"
        actions={
          <>
            <Button asChild variant="outline">
              <Link href="/live-map">
                <MapPinned className="size-4" />
                Live Operations Map
              </Link>
            </Button>
            <Button asChild>
              <Link href="/bookings">
                <Sparkles className="size-4" />
                Review All Bookings
              </Link>
            </Button>
          </>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {dashboardKpis.map((stat, index) => {
          const Icon = statIcons[index];
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.03 }}
            >
              <StatCard
                label={stat.label}
                value={formatStatValue(stat.value, stat.format)}
                delta={stat.delta}
                trendLabel={stat.trendLabel}
                icon={Icon}
              />
            </motion.div>
          );
        })}
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.6fr_1fr]">
        <ChartShell
          title="Booking Trend"
          description="Daily booking intake, emergency inflow, and completed jobs across the current week."
        >
          <div className="h-[340px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={bookingTrendData}>
                <defs>
                  <linearGradient id="bookingGradient" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="5%" stopColor="#0891b2" stopOpacity={0.45} />
                    <stop offset="95%" stopColor="#0891b2" stopOpacity={0.03} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip />
                <Area type="monotone" dataKey="bookings" stroke="#0891b2" fill="url(#bookingGradient)" strokeWidth={3} />
                <Area type="monotone" dataKey="completed" stroke="#10b981" fill="transparent" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </ChartShell>

        <ChartShell
          title="Revenue Trend"
          description="Weekly gross revenue versus worker payout obligations."
        >
          <div className="h-[340px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueTrendData}>
                <XAxis dataKey="label" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip formatter={(value) => formatCurrency(Number(value))} />
                <Bar dataKey="revenue" fill="#0f766e" radius={[8, 8, 0, 0]} />
                <Bar dataKey="payouts" fill="#f59e0b" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartShell>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.05fr_1.2fr_1fr]">
        <ChartShell
          title="Category Breakdown"
          description="Service mix across active bookings."
        >
          <div className="h-[290px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={serviceBreakdownData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={62}
                  outerRadius={102}
                  paddingAngle={4}
                >
                  {serviceBreakdownData.map((entry) => (
                    <Cell key={entry.name} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </ChartShell>

        <ChartShell title="Area-wise Demand" description="Demand intensity and average ETA by micro-market.">
          <div className="h-[290px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={areaDemandData} layout="vertical" margin={{ left: 8 }}>
                <XAxis type="number" hide />
                <YAxis type="category" dataKey="area" axisLine={false} tickLine={false} width={90} />
                <Tooltip />
                <Bar dataKey="demand" fill="#3b82f6" radius={[0, 10, 10, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartShell>

        <Card>
          <CardHeader>
            <CardTitle>Protected Communication</CardTitle>
            <p className="text-sm text-muted-foreground">
              Every live job uses masked-calling placeholders so provider apps never expose raw customer numbers.
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-[1.25rem] border border-primary/15 bg-primary/5 p-4">
              <div className="flex items-center gap-3">
                <div className="grid size-11 place-items-center rounded-2xl bg-primary/10 text-primary">
                  <ShieldCheck className="size-5" />
                </div>
                <div>
                  <p className="font-medium">Customer phone is masked</p>
                  <p className="text-sm text-muted-foreground">Example: `98xxxx3210`</p>
                </div>
              </div>
            </div>
            <div className="space-y-3 rounded-[1.25rem] border border-border/70 bg-secondary/30 p-4">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium">Policy compliance</p>
                <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-300">100%</span>
              </div>
              <Progress value={100} />
              <p className="text-sm text-muted-foreground">
                Provider-side actions are routed through masked bridge calls for both customer and worker conversations.
              </p>
            </div>
            <Button asChild variant="outline" className="w-full">
              <Link href="/settings">
                <BellRing className="size-4" />
                Review communication controls
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
        <Card>
          <CardHeader className="flex-row items-start justify-between">
            <div>
              <CardTitle>Recent Bookings</CardTitle>
              <p className="mt-2 text-sm text-muted-foreground">
                Latest jobs with Job IDs visible across operations, payments, and support.
              </p>
            </div>
            <Button asChild variant="outline" size="sm">
              <Link href="/bookings">View all</Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentBookings.map((booking) => (
                <Link
                  key={booking.jobId}
                  href={`/bookings/${booking.jobId}`}
                  className="flex flex-col gap-3 rounded-[1.25rem] border border-border/70 bg-background/50 p-4 transition-all hover:border-primary/30 hover:bg-primary/5 md:flex-row md:items-center md:justify-between"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-display text-lg font-semibold">{booking.jobId}</p>
                      <StatusBadge status={booking.bookingStatus} />
                      <StatusBadge status={booking.paymentStatus} />
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {booking.customerName} · {booking.service} / {booking.subService}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {booking.address.area} · ETA {booking.etaMinutes ? `${booking.etaMinutes} min` : "at site"}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{formatCurrency(booking.amount)}</p>
                    <p className="text-sm text-muted-foreground">{formatDateTime(booking.lastUpdated)}</p>
                  </div>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-4">
          <Card>
            <CardHeader>
              <CardTitle>Top Workers</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {topWorkers.map((worker) => (
                <Link
                  key={worker.id}
                  href={`/workers/${worker.id}`}
                  className="flex items-center justify-between rounded-[1.1rem] border border-border/70 bg-background/50 p-3 transition-colors hover:border-primary/25"
                >
                  <div>
                    <p className="font-medium">{worker.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {worker.currentArea} · {worker.serviceCategories.join(", ")}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{worker.rating.toFixed(1)}</p>
                    <p className="text-xs text-muted-foreground">{worker.performance.jobsToday} jobs today</p>
                  </div>
                </Link>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Live Operational Alerts</CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[250px] pr-4">
                <div className="space-y-3">
                  {liveAlerts.map((alert) => (
                    <div key={alert.id} className="rounded-[1.15rem] border border-border/70 bg-background/50 p-4">
                      <div className="flex items-center justify-between gap-3">
                        <p className="font-medium">{alert.title}</p>
                        <StatusBadge
                          status={
                            alert.severity === "Critical"
                              ? "Cancelled"
                              : alert.severity === "High"
                                ? "Pending"
                                : "Assigned"
                          }
                        />
                      </div>
                      <p className="mt-2 text-sm text-muted-foreground">{alert.description}</p>
                      <p className="mt-3 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                        {alert.area} · {formatDateTime(alert.createdAt)}
                      </p>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Delayed Jobs</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {delayedJobs.map((job) => (
              <Link
                key={job.jobId}
                href={`/bookings/${job.jobId}`}
                className="block rounded-[1.15rem] border border-border/70 bg-background/50 p-4 transition-colors hover:border-primary/25"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="font-medium">{job.jobId}</p>
                  <StatusBadge status={job.workerStatus} />
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  {job.customerName} · {job.service} · {job.address.area}
                </p>
              </Link>
            ))}
          </CardContent>
        </Card>

          <Card>
            <CardHeader>
              <CardTitle>Low-rated Job Signals</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {lowRatedJobSignals.map((item) => (
                <div key={item.jobId} className="rounded-[1.15rem] border border-border/70 bg-background/50 p-4">
                  <div className="flex items-center justify-between">
                    <p className="font-medium">{item.jobId}</p>
                    <p className="text-sm font-semibold">{item.rating.toFixed(1)}</p>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{item.issue}</p>
                </div>
              ))}
            </CardContent>
          </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Complaints</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentComplaints.map((complaint) => (
              <Link
                key={complaint.id}
                href="/support"
                className="block rounded-[1.15rem] border border-border/70 bg-background/50 p-4 transition-colors hover:border-primary/25"
              >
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
              </Link>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function bookingsWithLowRatedWorkers() {
  return [
    {
      jobId: "FTS-2026-00013",
      rating: 4.5,
      issue: "Quality complaint linked to active cleaning checklist gap in Sarjapur."
    },
    {
      jobId: "FTS-2026-00012",
      rating: 4.6,
      issue: "Repeated reschedule behavior from inspection slot in HSR Layout."
    }
  ];
}

