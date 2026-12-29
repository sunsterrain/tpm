import type { ComponentProps } from "react";

export function OverlappingIconBadge({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={`ring-1 ring-white dark:ring-white/10 flex items-center justify-center rounded-full bg-slate-200 z-10 p-[3px] dark:bg-slate-800 ${className ?? ""}`}
      {...props}
    />
  );
}
