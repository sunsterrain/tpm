import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function MutedHintRow({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames(
        "flex items-start mt-2 gap-1.5 text-xs text-gray-500 dark:text-gray-400",
        className,
      )}
      {...props}
    />
  );
}
