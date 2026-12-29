import { WarningTriangleIcon } from "../../../shared/icons/WarningTriangleIcon.tsx";
import type { ComponentProps } from "react";

export function ConfirmWarningIcon(props: ComponentProps<typeof WarningTriangleIcon>) {
  return <WarningTriangleIcon className="h-5 w-5 text-yellow-500 shrink-0" {...props} />;
}
