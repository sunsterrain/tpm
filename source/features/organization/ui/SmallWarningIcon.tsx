import { WarningTriangleIcon } from "../../../shared/icons/WarningTriangleIcon.tsx";
import type { ComponentProps } from "react";

export function SmallWarningIcon(props: ComponentProps<typeof WarningTriangleIcon>) {
  return <WarningTriangleIcon className="h-4 w-4 shrink-0" {...props} />;
}
