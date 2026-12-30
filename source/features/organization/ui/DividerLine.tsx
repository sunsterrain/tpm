import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function DividerLine({ className, ...props }: ComponentProps<"hr">) {
  return (
    <hr
      className={joinClassNames("flex-1 border-slate-200 dark:border-white/10", className)}
      {...props}
    />
  );
}
