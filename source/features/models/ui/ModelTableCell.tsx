import type { ComponentProps } from "react";

export function ModelTableCell({ className, ...props }: ComponentProps<"td">) {
  return (
    <td
      className={`text-slate-700 dark:text-slate-300 text-sm px-4 py-2 ${className ?? ""}`}
      {...props}
    />
  );
}
