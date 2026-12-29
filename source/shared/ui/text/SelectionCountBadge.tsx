import type { ComponentProps } from "react";

export function SelectionCountBadge({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={`flex items-center bg-slate-900/20 dark:bg-white/20 text-sm rounded-full px-1.5 justify-center min-w-5 group-disabled:text-neutral-200 h-5 dark:group-disabled:text-neutral-400 ${className ?? ""}`}
      {...props}
    />
  );
}
