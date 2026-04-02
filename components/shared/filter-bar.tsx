import type { ReactNode } from "react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface FilterBarProps {
  title?: string;
  description?: string;
  children: ReactNode;
  actions?: ReactNode;
}

export function FilterBar({ title = "Filters", description, children, actions }: FilterBarProps) {
  return (
    <Card>
      <CardHeader className="flex-row items-start justify-between gap-4">
        <div>
          <CardTitle>{title}</CardTitle>
          {description ? <p className="mt-2 text-sm text-muted-foreground">{description}</p> : null}
        </div>
        {actions}
      </CardHeader>
      <CardContent className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">{children}</CardContent>
    </Card>
  );
}

