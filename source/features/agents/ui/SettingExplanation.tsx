import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function SettingExplanation({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames(
        "mt-2 text-sm font-normal text-slate-600 dark:text-slate-400",
        className,
      )}
      {...props}
    />
  );
}
