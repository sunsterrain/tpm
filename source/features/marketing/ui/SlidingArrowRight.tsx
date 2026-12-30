import { ArrowRightIcon } from "../../../shared/icons/ArrowRightIcon.tsx";
import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function SlidingArrowRight({ className, ...props }: ComponentProps<typeof ArrowRightIcon>) {
  return (
    <ArrowRightIcon
      className={joinClassNames(
        "group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform h-5 w-5 shrink-0",
        className,
      )}
      {...props}
    />
  );
}
