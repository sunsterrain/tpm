import type { ComponentProps } from "react";

export function ResponsiveTitleBar({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={`flex flex-col items-start justify-between gap-2 w-full sm:flex-row ${className ?? ""}`}
      {...props}
    />
  );
}
