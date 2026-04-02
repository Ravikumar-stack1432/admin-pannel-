"use client";

import { Download, FileSpreadsheet, FileText, PieChart as PieChartIcon } from "lucide-react";
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";

import { areaDemandData, bookingTrendData, reportSummaries } from "@/data";
import { ChartShell } from "@/components/shared/chart-shell";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/format";

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Insights"
        title="Reports"
        description="Daily, weekly, and monthly reporting surfaces for worker performance, area demand, cancellation analysis, complaint analysis, retention, and reconciliation."
        badge="Export ready"
        actions={
          <>
            <Button variant="outline">
              <Download className="size-4" />
              CSV
            </Button>
            <Button variant="outline">
              <FileSpreadsheet className="size-4" />
              Excel
            </Button>
            <Button>
              <FileText className="size-4" />
              PDF
            </Button>
          </>
        }
      />

      <div className="grid gap-4 xl:grid-cols-3">
        {reportSummaries.map((summary) => (
          <Card key={summary.period}>
            <CardHeader>
              <CardTitle>{summary.period} Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <p className="text-sm text-muted-foreground">Bookings</p>
                  <p className="font-display text-2xl font-semibold">{summary.bookings}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Revenue</p>
                  <p className="font-display text-2xl font-semibold">{formatCurrency(summary.grossRevenue)}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Completion rate</p>
                  <p className="font-medium">{summary.completedRate}%</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Cancellation rate</p>
                  <p className="font-medium">{summary.cancellationRate}%</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Top service</p>
                  <p className="font-medium">{summary.topService}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Top area</p>
                  <p className="font-medium">{summary.topArea}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
        <ChartShell title="Cancellation & Completion Analysis" description="Trends in booking intake and completed jobs.">
          <div className="h-[340px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={bookingTrendData}>
                <XAxis dataKey="day" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip />
                <Bar dataKey="bookings" fill="#0891b2" radius={[10, 10, 0, 0]} />
                <Bar dataKey="completed" fill="#10b981" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartShell>

        <Card>
          <CardHeader>
            <CardTitle>Report Buckets</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              "Worker performance",
              "Area demand",
              "Cancellation analysis",
              "Complaint analysis",
              "Customer retention",
              "Payment reconciliation"
            ].map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-[1.1rem] border border-border/70 bg-background/50 p-4">
                <div className="grid size-10 place-items-center rounded-2xl bg-primary/10 text-primary">
                  <PieChartIcon className="size-4" />
                </div>
                <p className="font-medium">{item}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <ChartShell title="Area Demand Report" description="Top micro-markets by demand pressure.">
        <div className="h-[320px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={areaDemandData} layout="vertical" margin={{ left: 20 }}>
              <XAxis type="number" hide />
              <YAxis type="category" dataKey="area" axisLine={false} tickLine={false} width={90} />
              <Tooltip />
              <Bar dataKey="demand" fill="#3b82f6" radius={[0, 10, 10, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </ChartShell>
    </div>
  );
}

