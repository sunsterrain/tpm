import { ChevronRightIcon } from "../../../shared/icons/ChevronRightIcon.tsx";
import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function SmallChevronRight({
  className,
  ...props
}: ComponentProps<typeof ChevronRightIcon>) {
  return (
    <ChevronRightIcon className={joinClassNames("w-3.5 h-3.5 shrink-0", className)} {...props} />
  );
}
