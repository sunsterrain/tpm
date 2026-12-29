import type { ComponentProps } from "react";

export function OverflowCountChip({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={`inline-flex items-center py-0.5 rounded-md bg-slate-100 dark:bg-white/10 text-xs text-slate-500 dark:text-slate-400 ${className ?? ""}`}
      {...props}
    />
  );
}
