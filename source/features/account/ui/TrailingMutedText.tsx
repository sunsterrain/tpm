import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function TrailingMutedText({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames("me-0.5 text-slate-600 dark:text-slate-400", className)}
      {...props}
    />
  );
}
