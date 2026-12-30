import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function RuleLine({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames(
        "border-t flex-grow border-slate-200 dark:border-slate-700",
        className,
      )}
      {...props}
    />
  );
}
