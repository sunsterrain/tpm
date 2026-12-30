import { ChevronRightIcon } from "../../../shared/icons/ChevronRightIcon.tsx";
import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function SectionChevron({ className, ...props }: ComponentProps<typeof ChevronRightIcon>) {
  return (
    <ChevronRightIcon
      className={joinClassNames(
        "w-4 h-4 shrink-0 text-slate-500 dark:text-slate-400 transition-transform group-open:rotate-90 rtl:group-open:-rotate-90",
        className,
      )}
      {...props}
    />
  );
}
