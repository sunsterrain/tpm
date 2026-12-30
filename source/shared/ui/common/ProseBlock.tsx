import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function ProseBlock({ className, ...props }: ComponentProps<"div">) {
  return (
    <div className={joinClassNames("prose prose-sm dark:prose-invert", className)} {...props} />
  );
}
