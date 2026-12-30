import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function MenuSectionLabel({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames(
        "px-2 py-2 text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wide",
        className,
      )}
      {...props}
    />
  );
}
