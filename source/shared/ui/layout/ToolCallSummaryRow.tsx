import type { ComponentProps } from "react";

export function ToolCallSummaryRow(props: ComponentProps<"div">) {
  return (
    <div
      className="flex items-center text-xs text-slate-600 dark:text-slate-400 truncate w-full justify-start gap-2"
      {...props}
    />
  );
}
