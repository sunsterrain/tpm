import type { ComponentProps } from "react";

export function BlueNoticeRow({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={`flex items-start gap-2 text-sm px-3 py-2 bg-blue-50 dark:bg-blue-500/10 ${className ?? ""}`}
      {...props}
    />
  );
}
