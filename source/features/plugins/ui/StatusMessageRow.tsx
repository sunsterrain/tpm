import type { ComponentProps } from "react";

export function StatusMessageRow({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={`flex items-center justify-start gap-2 mt-4 text-sm ${className ?? ""}`}
      {...props}
    />
  );
}
