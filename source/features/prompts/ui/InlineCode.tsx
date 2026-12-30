import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function InlineCode({ className, ...props }: ComponentProps<"code">) {
  return (
    <code
      className={joinClassNames(
        "text-xs bg-gray-200 dark:bg-zinc-900 text-gray-700 dark:text-gray-200",
        className,
      )}
      {...props}
    />
  );
}
