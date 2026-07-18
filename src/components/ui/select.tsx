import type { SelectHTMLAttributes } from "react";
import { cn } from "@/lib/utilities/cn";

export function Select({
  className,
  children,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={cn(
        "w-full rounded-md border border-border bg-card px-3 py-2 text-sm text-foreground",
        className,
      )}
      {...props}
    >
      {children}
    </select>
  );
}
