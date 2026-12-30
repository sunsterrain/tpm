import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function SmallFaintSpan({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={joinClassNames("text-xs text-slate-500 dark:text-slate-300", className)}
      {...props}
    />
  );
}
