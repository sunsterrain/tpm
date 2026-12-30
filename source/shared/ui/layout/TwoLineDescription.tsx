import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function TwoLineDescription({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames(
        "text-slate-500 dark:text-slate-400 text-xs font-normal line-clamp-2",
        className,
      )}
      {...props}
    />
  );
}
