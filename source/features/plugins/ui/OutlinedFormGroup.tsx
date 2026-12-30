import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function OutlinedFormGroup({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames(
        "rounded-xl border border-slate-200 dark:border-white/10 p-4 space-y-4",
        className,
      )}
      {...props}
    />
  );
}
