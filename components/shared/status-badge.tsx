import { STATUS_STYLES } from "@/constants";
import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  status: keyof typeof STATUS_STYLES;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold tracking-wide",
        STATUS_STYLES[status],
        className
      )}
    >
      {status}
    </span>
  );
}

