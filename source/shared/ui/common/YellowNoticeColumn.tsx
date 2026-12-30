import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function YellowNoticeColumn({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames(
        "text-sm text-yellow-700 dark:text-yellow-300 space-y-3",
        className,
      )}
      {...props}
    />
  );
}
