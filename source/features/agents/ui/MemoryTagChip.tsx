import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function MemoryTagChip({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={joinClassNames(
        "text-xs font-medium truncate rounded-md px-1.5 py-0.5 text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-white/10 max-w-full",
        className,
      )}
      {...props}
    />
  );
}
