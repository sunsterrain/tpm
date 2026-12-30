import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function ResponseIconBadge({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={joinClassNames(
        "flex items-center bg-gray-200 dark:bg-gray-700 h-7 w-7 rounded-full relative justify-center",
        className,
      )}
      {...props}
    />
  );
}
