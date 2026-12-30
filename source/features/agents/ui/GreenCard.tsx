import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function GreenCard({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames(
        "rounded-xl border border-green-200 dark:border-green-700/50 bg-green-50/60 dark:bg-green-900/15 p-3 sm:p-4",
        className,
      )}
      {...props}
    />
  );
}
