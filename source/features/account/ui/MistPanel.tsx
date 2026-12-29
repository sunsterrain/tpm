import type { ComponentProps } from "react";

export function MistPanel({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={`flex flex-col gap-4 p-4 rounded-xl bg-slate-50 dark:bg-white/5 ${className ?? ""}`}
      {...props}
    />
  );
}
