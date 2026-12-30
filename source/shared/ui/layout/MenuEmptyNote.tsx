import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function MenuEmptyNote({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames(
        "text-sm text-center text-slate-600 dark:text-slate-400 py-2",
        className,
      )}
      {...props}
    />
  );
}
