import { WarningTriangleIcon } from "../../icons/WarningTriangleIcon.tsx";
import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function InlineWarningIcon({
  className,
  ...props
}: ComponentProps<typeof WarningTriangleIcon>) {
  return (
    <WarningTriangleIcon
      className={joinClassNames("mt-0.5 h-4 w-4 shrink-0", className)}
      {...props}
    />
  );
}
