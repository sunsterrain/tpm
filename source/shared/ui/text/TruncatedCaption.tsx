import type { ComponentProps } from "react";

export function TruncatedCaption({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={`block truncate text-xs text-slate-500 dark:text-slate-400 ${className ?? ""}`}
      {...props}
    />
  );
}
