import { ChevronRightIcon } from "../../icons/ChevronRightIcon.tsx";
import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function CollapsedChevron({ className, ...props }: ComponentProps<typeof ChevronRightIcon>) {
  return (
    <ChevronRightIcon
      className={joinClassNames("w-4 h-4 shrink-0 text-slate-500 dark:text-slate-400", className)}
      {...props}
    />
  );
}
