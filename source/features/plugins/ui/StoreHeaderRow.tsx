import type { ComponentProps } from "react";

export function StoreHeaderRow({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={`flex flex-wrap items-center justify-between gap-2 shrink-0 pb-4 ${className ?? ""}`}
      {...props}
    />
  );
}
