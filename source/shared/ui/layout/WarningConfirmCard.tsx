import type { ComponentProps } from "react";

export function WarningConfirmCard({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={`border-yellow-400 dark:border-yellow-400/60 p-4 rounded-xl border bg-yellow-50 dark:bg-yellow-900/30 ${className ?? ""}`}
      {...props}
    />
  );
}
