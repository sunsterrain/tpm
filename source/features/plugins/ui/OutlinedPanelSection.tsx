import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function OutlinedPanelSection({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames(
        "rounded-xl border border-slate-200 dark:border-white/10 p-2",
        className,
      )}
      {...props}
    />
  );
}
