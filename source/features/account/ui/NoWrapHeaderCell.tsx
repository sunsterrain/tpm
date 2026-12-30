import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function NoWrapHeaderCell({ className, ...props }: ComponentProps<"th">) {
  return (
    <th
      className={joinClassNames(
        "whitespace-nowrap font-semibold px-3 py-3.5 text-start text-sm text-slate-900 dark:text-white",
        className,
      )}
      {...props}
    />
  );
}
