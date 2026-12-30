import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function ToolCallSummaryRow({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames(
        "flex items-center text-xs text-slate-600 dark:text-slate-400 truncate w-full justify-start gap-2",
        className,
      )}
      {...props}
    />
  );
}
