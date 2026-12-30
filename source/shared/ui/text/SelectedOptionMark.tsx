import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function SelectedOptionMark({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={joinClassNames(
        "flex items-center text-blue-600 absolute inset-y-0 pe-2 end-0 dark:text-blue-500",
        className,
      )}
      {...props}
    />
  );
}
