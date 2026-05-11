import { cn } from "@/lib/utils/cn";
import type { ComponentProps } from "react";

export function Badge({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-border bg-muted px-3 py-1 text-xs font-medium text-foreground",
        className,
      )}
      {...props}
    />
  );
}
