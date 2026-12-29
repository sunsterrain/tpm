import type { ComponentProps } from "react";

export function OfferIconBadge({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={`flex items-center h-8 w-8 shrink-0 justify-center bg-white/15 ring-1 ring-white/25 ${className ?? ""}`}
      {...props}
    />
  );
}
