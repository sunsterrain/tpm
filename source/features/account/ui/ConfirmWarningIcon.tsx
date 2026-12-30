import { WarningTriangleIcon } from "../../../shared/icons/WarningTriangleIcon.tsx";
import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function ConfirmWarningIcon({
  className,
  ...props
}: ComponentProps<typeof WarningTriangleIcon>) {
  return (
    <WarningTriangleIcon
      className={joinClassNames("h-5 w-5 text-yellow-500 shrink-0", className)}
      {...props}
    />
  );
}
