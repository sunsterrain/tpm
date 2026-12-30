import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function TagsEmptyNote({ className, ...props }: ComponentProps<"p">) {
  return (
    <p
      className={joinClassNames(
        "py-2 text-sm text-gray-500 dark:text-gray-400 text-center",
        className,
      )}
      {...props}
    />
  );
}
