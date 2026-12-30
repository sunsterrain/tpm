import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function SelectHint({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames(
        "mt-1 text-slate-500 dark:text-slate-400 text-xs w-full",
        className,
      )}
      {...props}
    />
  );
}
