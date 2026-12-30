import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function StrongSettingHeading({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames(
        "flex items-center antialiased text-sm font-semibold gap-2 text-slate-900 dark:text-white leading-5",
        className,
      )}
      {...props}
    />
  );
}
