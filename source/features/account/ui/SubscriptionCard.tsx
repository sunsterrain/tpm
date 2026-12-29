import type { ComponentProps } from "react";

export function SubscriptionCard({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={`flex flex-col rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 p-4 ${className ?? ""}`}
      {...props}
    />
  );
}
