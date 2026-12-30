import type { ComponentProps } from "react";
import { joinClassNames } from "../utils/joinClassNames.ts";

export function AlertCircleIconSection({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames(
        "text-red-700 dark:text-red-300 flex items-start gap-2 rounded-lg text-sm px-3 py-2 border border-red-200 bg-red-50 dark:border-red-700/50 dark:bg-red-900/30",
        className,
      )}
      {...props}
    />
  );
}
