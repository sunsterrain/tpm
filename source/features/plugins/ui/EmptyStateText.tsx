import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function EmptyStateText({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames("text-center text-slate-500 dark:text-slate-400 py-10", className)}
      {...props}
    />
  );
}
