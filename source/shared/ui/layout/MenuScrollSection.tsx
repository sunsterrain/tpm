import type { ComponentProps } from "react";

export function MenuScrollSection({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={`flex flex-col pb-2 border-b border-slate-200 dark:border-slate-700 flex-1 min-h-0 ${className ?? ""}`}
      {...props}
    />
  );
}
