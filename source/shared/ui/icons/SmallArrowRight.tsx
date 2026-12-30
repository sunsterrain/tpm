import { ArrowRightIcon } from "../../icons/ArrowRightIcon.tsx";
import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function SmallArrowRight({ className, ...props }: ComponentProps<typeof ArrowRightIcon>) {
  return <ArrowRightIcon className={joinClassNames("h-4 w-4 shrink-0", className)} {...props} />;
}
