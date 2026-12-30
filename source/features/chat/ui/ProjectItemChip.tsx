import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function ProjectItemChip({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={joinClassNames(
        "inline-block px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/10 text-xs text-slate-600 dark:text-slate-400 truncate max-w-[285px]",
        className,
      )}
      {...props}
    />
  );
}
