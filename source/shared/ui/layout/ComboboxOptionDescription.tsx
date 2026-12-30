import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function ComboboxOptionDescription({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames(
        "text-xs text-slate-600 dark:text-slate-400 font-normal truncate w-full",
        className,
      )}
      {...props}
    />
  );
}
