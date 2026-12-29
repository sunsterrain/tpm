import type { ComponentProps } from "react";

export function PlanStatusTag({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={`inline-block rounded-md text-xs px-2 py-1 text-white ${className ?? ""}`}
      {...props}
    />
  );
}
