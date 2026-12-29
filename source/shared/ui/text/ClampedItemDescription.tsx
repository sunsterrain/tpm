import type { ComponentProps } from "react";

export function ClampedItemDescription({ className, ...props }: ComponentProps<"p">) {
  return (
    <p
      className={`text-xs text-slate-600 dark:text-slate-400 break-words line-clamp-2 ${className ?? ""}`}
      {...props}
    />
  );
}
