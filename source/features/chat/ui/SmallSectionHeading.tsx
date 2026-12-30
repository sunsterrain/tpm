import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function SmallSectionHeading({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames(
        "flex items-center gap-1 text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5",
        className,
      )}
      {...props}
    />
  );
}
