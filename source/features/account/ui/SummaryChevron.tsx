import { ChevronRightIcon } from "../../../shared/icons/ChevronRightIcon.tsx";
import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function SummaryChevron({ className, ...props }: ComponentProps<typeof ChevronRightIcon>) {
  return (
    <ChevronRightIcon
      className={joinClassNames(
        "w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-open:rotate-90 rtl:group-open:-rotate-90",
        className,
      )}
      {...props}
    />
  );
}
