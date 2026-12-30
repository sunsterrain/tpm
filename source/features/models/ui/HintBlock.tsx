import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function HintBlock({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames("text-xs text-slate-600 dark:text-slate-400 my-1", className)}
      {...props}
    />
  );
}
