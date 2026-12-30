import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function DividerBlock({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames("my-2 border-t border-slate-200 dark:border-slate-700", className)}
      {...props}
    />
  );
}
