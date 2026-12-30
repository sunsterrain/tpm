import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function CapsSectionHeading({ className, ...props }: ComponentProps<"h4">) {
  return (
    <h4
      className={joinClassNames(
        "text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-2",
        className,
      )}
      {...props}
    />
  );
}
