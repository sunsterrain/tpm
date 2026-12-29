import type { ComponentProps } from "react";

export function FileTableCell({ className, ...props }: ComponentProps<"td">) {
  return (
    <td
      className={`text-slate-500 dark:text-slate-400 text-sm whitespace-nowrap p-3 ${className ?? ""}`}
      {...props}
    />
  );
}
