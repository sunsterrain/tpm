import type { ComponentProps } from "react";

export function StoreTitleRow({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={`flex items-center gap-2 text-base shrink-0 pb-4 ${className ?? ""}`}
      {...props}
    />
  );
}
