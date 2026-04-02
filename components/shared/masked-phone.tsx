import { Phone, ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface MaskedPhoneProps {
  value: string;
  title?: string;
  showActions?: boolean;
}

export function MaskedPhone({
  value,
  title = "Protected communication",
  showActions = false
}: MaskedPhoneProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2 text-sm font-medium">
        <ShieldCheck className="size-4 text-primary" />
        <span>{title}</span>
      </div>
      <Card className="border-primary/15 bg-primary/5 p-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-2xl font-semibold tracking-tight">{value}</p>
            <p className="text-sm text-muted-foreground">
              Direct customer numbers stay hidden from providers. Calls route through masked bridging.
            </p>
          </div>
          {showActions ? (
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" size="sm">
                <Phone className="size-4" />
                Call Customer
              </Button>
              <Button variant="outline" size="sm">
                <Phone className="size-4" />
                Call Worker
              </Button>
            </div>
          ) : null}
        </div>
      </Card>
    </div>
  );
}

