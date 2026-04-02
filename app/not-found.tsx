import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function NotFound() {
  return (
    <div className="grid min-h-screen place-items-center p-6">
      <Card className="max-w-xl">
        <CardContent className="space-y-4 p-8 text-center">
          <p className="text-sm uppercase tracking-[0.28em] text-primary">Not Found</p>
          <h1 className="font-display text-3xl font-semibold">This route is not available</h1>
          <p className="text-sm leading-6 text-muted-foreground">
            The page you requested does not exist in the current admin scaffold or the record may not be present in mock data.
          </p>
          <Button asChild>
            <Link href="/dashboard">
              <ArrowLeft className="size-4" />
              Back to dashboard
            </Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
