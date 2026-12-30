import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function DialogIconTile({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames(
        "text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-500/10 h-10 w-10 flex items-center justify-center rounded-xl flex-shrink-0",
        className,
      )}
      {...props}
    />
  );
}
