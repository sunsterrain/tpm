import type { ComponentProps } from "react";

export function ResponsiveCenteredRow({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={`flex flex-col sm:flex-row items-center justify-center gap-2 ${className ?? ""}`}
      {...props}
    />
  );
}
