import { ArrowRightIcon } from "../../../shared/icons/ArrowRightIcon.tsx";
import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function BackArrowIcon({ className, ...props }: ComponentProps<typeof ArrowRightIcon>) {
  return (
    <ArrowRightIcon
      className={joinClassNames("h-4 w-4 shrink-0 rotate-180", className)}
      {...props}
    />
  );
}
