import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function SettingsOutlineCard({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames(
        "rounded-2xl border border-slate-200 p-4 dark:border-slate-700 sm:p-5",
        className,
      )}
      {...props}
    />
  );
}
