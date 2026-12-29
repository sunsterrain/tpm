import type { ComponentProps } from "react";

export function MemoryScopeBadge({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={`mt-0.5 shrink-0 rounded-full p-1.5 text-white ${className ?? ""}`}
      {...props}
    />
  );
}
