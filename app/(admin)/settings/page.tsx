"use client";

import { BellRing, CreditCard, Lock, SlidersHorizontal, TimerReset } from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

function SettingRow({
  title,
  description,
  value
}: {
  title: string;
  description: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-[1.1rem] border border-border/70 bg-background/50 p-4">
      <div>
        <p className="font-medium">{title}</p>
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      </div>
      <span className="rounded-full border border-border/70 px-3 py-1 text-xs font-medium">{value}</span>
    </div>
  );
}

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Configuration"
        title="Settings"
        description="Polished frontend configuration surfaces for masked communication, dispatch rules, finance policies, alerts, and SLA controls."
        badge="Backend-ready settings"
      />

      <Tabs defaultValue="communication">
        <TabsList>
          <TabsTrigger value="communication">Communication</TabsTrigger>
          <TabsTrigger value="dispatch">Dispatch</TabsTrigger>
          <TabsTrigger value="finance">Finance</TabsTrigger>
          <TabsTrigger value="alerts">Alerts</TabsTrigger>
        </TabsList>

        <TabsContent value="communication">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lock className="size-5 text-primary" />
                Masked Communication Controls
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <SettingRow
                title="Customer phone masking"
                description="Customer numbers remain hidden from workers and routed through protected calls."
                value="Enabled"
              />
              <SettingRow
                title="Call bridge retention"
                description="Call bridge metadata stays in the admin console for audit without exposing raw numbers."
                value="30 days"
              />
              <SettingRow
                title="Support escalation on privacy breach"
                description="Auto-create support ticket if any direct-number disclosure attempt is detected later."
                value="Automatic"
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="dispatch">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <SlidersHorizontal className="size-5 text-primary" />
                Dispatch Logic
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <SettingRow
                title="Emergency auto-priority"
                description="Leak, outage, and safety keywords trigger emergency flagging."
                value="Enabled"
              />
              <SettingRow
                title="Primary assignment rule"
                description="Nearest available worker with matching skill and on-duty state."
                value="Geo + skill"
              />
              <SettingRow
                title="Response SLA"
                description="Operations alert window for unaccepted jobs."
                value="12 minutes"
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="finance">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="size-5 text-primary" />
                Finance & Settlement
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <SettingRow
                title="Settlement batch time"
                description="Worker payouts queued into settlement batches each evening."
                value="8:00 PM"
              />
              <SettingRow
                title="Refund approval flow"
                description="Refunds above ₹1,500 require Finance Manager approval."
                value="Two-step"
              />
              <SettingRow
                title="Invoice generation"
                description="Job ID is embedded into invoice and reconciliation exports."
                value="Automatic"
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="alerts">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BellRing className="size-5 text-primary" />
                Alerts & SLA Monitoring
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <SettingRow
                title="Delayed job alerts"
                description="Push alert to operations when ETA slips beyond dispatch commitment."
                value="Enabled"
              />
              <SettingRow
                title="Quality anomaly threshold"
                description="Support alert raised when checklist completion falls below 85%."
                value="85%"
              />
              <SettingRow
                title="Ops summary cadence"
                description="Auto-summary cards refresh with near realtime mock telemetry."
                value="15 sec"
              />
              <div className="rounded-[1.1rem] border border-border/70 bg-background/50 p-4">
                <div className="flex items-center gap-2">
                  <TimerReset className="size-4 text-primary" />
                  <p className="font-medium">Future integration note</p>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  Each settings group is organized for API-backed persistence later without changing the visual information architecture.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

