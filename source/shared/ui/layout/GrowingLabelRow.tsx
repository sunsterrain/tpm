import type { ComponentProps } from "react";

export function GrowingLabelRow({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={`flex items-center justify-start gap-2 flex-1 min-w-0 ${className ?? ""}`}
      {...props}
    />
  );
}
