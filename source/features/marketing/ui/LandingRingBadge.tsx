import type { ComponentProps } from "react";

export function LandingRingBadge({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={`flex items-center justify-center w-fit gap-2 px-3 py-1 rounded-full ring-1 ring-slate-300 text-sm font-medium ${className ?? ""}`}
      {...props}
    />
  );
}
