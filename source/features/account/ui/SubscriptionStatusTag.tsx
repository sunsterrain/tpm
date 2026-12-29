import type { ComponentProps } from "react";

export function SubscriptionStatusTag({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={`uppercase tracking-wide inline-block rounded text-[11px] font-semibold px-2 py-0.5 text-white ${className ?? ""}`}
      {...props}
    />
  );
}
