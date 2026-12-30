import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function ComboboxOptionTitle({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames(
        "text-slate-900 dark:text-white text-base font-normal leading-normal flex-shrink-0 truncate w-fit",
        className,
      )}
      {...props}
    />
  );
}
