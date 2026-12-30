import { WarningTriangleIcon } from "../../../shared/icons/WarningTriangleIcon.tsx";
import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function SmallWarningIcon({
  className,
  ...props
}: ComponentProps<typeof WarningTriangleIcon>) {
  return (
    <WarningTriangleIcon className={joinClassNames("h-4 w-4 shrink-0", className)} {...props} />
  );
}
