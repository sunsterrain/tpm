import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function MutedTableCell({ className, ...props }: ComponentProps<"td">) {
  return (
    <td
      className={joinClassNames(
        "whitespace-nowrap p-3 text-sm text-slate-500 dark:text-slate-400",
        className,
      )}
      {...props}
    />
  );
}
