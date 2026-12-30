import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function MenuLockedNote({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames(
        "p-2 text-sm font-semibold text-gray-600 dark:text-slate-400",
        className,
      )}
      {...props}
    />
  );
}
