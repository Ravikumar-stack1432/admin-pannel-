import Link from "next/link";
import { BellRing, CheckCheck, ShieldCheck } from "lucide-react";

import { notifications } from "@/data";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDateTime } from "@/lib/format";

export default function NotificationsPage() {
  const unread = notifications.filter((notification) => !notification.read);
  const read = notifications.filter((notification) => notification.read);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Signals"
        title="Notifications"
        description="Central notification feed for operational alerts, finance reminders, quality issues, and protected communication updates."
        badge={`${unread.length} unread`}
        actions={
          <Button variant="outline">
            <CheckCheck className="size-4" />
            Mark all as read
          </Button>
        }
      />

      <Card className="border-primary/15 bg-primary/5">
        <CardContent className="flex items-center gap-3 p-5 text-sm text-primary">
          <ShieldCheck className="size-4" />
          Communication notices confirm that customer phone numbers remain masked across every operational flow.
        </CardContent>
      </Card>

      <div className="grid gap-4 xl:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Unread</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {unread.map((notification) => (
              <div key={notification.id} className="rounded-[1.1rem] border border-border/70 bg-background/50 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-medium">{notification.title}</p>
                    <p className="mt-2 text-sm text-muted-foreground">{notification.body}</p>
                  </div>
                  <BellRing className="size-4 text-primary" />
                </div>
                <div className="mt-4 flex items-center justify-between gap-3">
                  <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                    {formatDateTime(notification.createdAt)}
                  </p>
                  {notification.href ? (
                    <Button asChild variant="outline" size="sm">
                      <Link href={notification.href}>{notification.actionLabel ?? "Open"}</Link>
                    </Button>
                  ) : null}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Read</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {read.map((notification) => (
              <div key={notification.id} className="rounded-[1.1rem] border border-border/70 bg-background/50 p-4">
                <p className="font-medium">{notification.title}</p>
                <p className="mt-2 text-sm text-muted-foreground">{notification.body}</p>
                <p className="mt-4 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  {formatDateTime(notification.createdAt)}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

