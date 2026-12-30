import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function DividedColumn({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames(
        "flex flex-col divide-y divide-slate-900/5 dark:divide-white/5",
        className,
      )}
      {...props}
    />
  );
}
