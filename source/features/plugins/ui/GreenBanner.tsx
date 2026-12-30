import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function GreenBanner({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames(
        "mb-6 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg",
        className,
      )}
      {...props}
    />
  );
}
