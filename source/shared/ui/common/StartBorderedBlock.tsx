import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function StartBorderedBlock({ className, ...props }: ComponentProps<"div">) {
  return (
    <div className={joinClassNames("ps-4 border-s-2 dark:border-zinc-600", className)} {...props} />
  );
}
