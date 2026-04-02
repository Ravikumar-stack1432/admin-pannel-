"use client";

import { Landmark, TrendingUp, Wallet2 } from "lucide-react";
import {
  Bar,
  BarChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";

import { areaDemandData, payments, revenueTrendData, serviceBreakdownData, workers } from "@/data";
import { ChartShell } from "@/components/shared/chart-shell";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/format";

const workerCollections = workers
  .map((worker) => ({
    name: worker.name,
    collection: payments
      .filter((payment) => payment.workerId === worker.id)
      .reduce((sum, payment) => sum + payment.workerPayout, 0)
  }))
  .sort((a, b) => b.collection - a.collection)
  .slice(0, 6);

export default function EarningsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Revenue"
        title="Earnings & Revenue"
        description="Financial overview of gross collections, worker payouts, service-wise revenue mix, settlement workload, and area contribution."
        badge="Finance health"
        actions={<Button variant="outline">Export revenue snapshot</Button>}
      />

      <div className="grid gap-4 md:grid-cols-3">
        {[
          {
            label: "Gross revenue",
            value: formatCurrency(payments.reduce((sum, payment) => sum + payment.amount, 0)),
            icon: TrendingUp
          },
          {
            label: "Worker payouts",
            value: formatCurrency(payments.reduce((sum, payment) => sum + payment.workerPayout, 0)),
            icon: Wallet2
          },
          {
            label: "Pending settlements",
            value: formatCurrency(
              payments
                .filter((payment) => payment.settlementStatus === "Pending Settlement")
                .reduce((sum, payment) => sum + payment.workerPayout, 0)
            ),
            icon: Landmark
          }
        ].map((item) => {
          const Icon = item.icon;
          return (
            <Card key={item.label}>
              <CardContent className="flex items-center justify-between p-5">
                <div>
                  <p className="text-sm text-muted-foreground">{item.label}</p>
                  <p className="mt-3 font-display text-3xl font-semibold">{item.value}</p>
                </div>
                <div className="grid size-12 place-items-center rounded-2xl bg-primary/10 text-primary">
                  <Icon className="size-5" />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
        <ChartShell title="Revenue vs Payouts" description="Weekly financial flow over the current month.">
          <div className="h-[340px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueTrendData}>
                <XAxis dataKey="label" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip formatter={(value) => formatCurrency(Number(value))} />
                <Bar dataKey="revenue" fill="#0f766e" radius={[10, 10, 0, 0]} />
                <Bar dataKey="payouts" fill="#3b82f6" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartShell>

        <ChartShell title="Service-wise Revenue" description="Revenue contribution by service category.">
          <div className="h-[340px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={serviceBreakdownData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={65}
                  outerRadius={108}
                  paddingAngle={4}
                />
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </ChartShell>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1fr_1fr_0.9fr]">
        <ChartShell title="Area-wise Revenue Potential" description="Demand-weighted area signals for finance planning.">
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={areaDemandData} layout="vertical" margin={{ left: 12 }}>
                <XAxis type="number" hide />
                <YAxis type="category" dataKey="area" axisLine={false} tickLine={false} width={90} />
                <Tooltip />
                <Bar dataKey="demand" fill="#f59e0b" radius={[0, 10, 10, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartShell>

        <Card>
          <CardHeader>
            <CardTitle>Worker-wise Collections</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {workerCollections.map((worker) => (
              <div key={worker.name} className="rounded-[1.1rem] border border-border/70 bg-background/50 p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-medium">{worker.name}</p>
                  <p className="font-medium">{formatCurrency(worker.collection)}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Settlement Snapshot</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              {
                label: "Pending Settlement",
                value: formatCurrency(
                  payments
                    .filter((payment) => payment.settlementStatus === "Pending Settlement")
                    .reduce((sum, payment) => sum + payment.workerPayout, 0)
                )
              },
              {
                label: "On Hold",
                value: formatCurrency(
                  payments
                    .filter((payment) => payment.settlementStatus === "On Hold")
                    .reduce((sum, payment) => sum + payment.workerPayout, 0)
                )
              },
              {
                label: "Refund tracking",
                value: formatCurrency(payments.reduce((sum, payment) => sum + payment.refundAmount, 0))
              }
            ].map((item) => (
              <div key={item.label} className="rounded-[1.1rem] border border-border/70 bg-background/50 p-4">
                <p className="text-sm text-muted-foreground">{item.label}</p>
                <p className="mt-2 font-display text-2xl font-semibold">{item.value}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

