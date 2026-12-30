import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function UpdateIconBadge({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={joinClassNames(
        "flex items-center text-slate-500 dark:text-slate-400 rounded-full bg-slate-900/5 dark:bg-white/10 h-10 w-10 justify-center",
        className,
      )}
      {...props}
    />
  );
}
