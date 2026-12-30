import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function TruncatedTitle({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={joinClassNames(
        "text-sm font-semibold text-slate-900 dark:text-white truncate",
        className,
      )}
      {...props}
    />
  );
}
