import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function OrangeSmallNote({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames("text-xs text-orange-600 dark:text-orange-500", className)}
      {...props}
    />
  );
}
