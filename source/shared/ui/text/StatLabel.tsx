import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function StatLabel({ className, ...props }: ComponentProps<"p">) {
  return (
    <p
      className={joinClassNames(
        "text-sm text-slate-500 dark:text-slate-400 flex items-center gap-1",
        className,
      )}
      {...props}
    />
  );
}
