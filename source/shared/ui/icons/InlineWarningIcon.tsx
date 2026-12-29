import { WarningTriangleIcon } from "../../icons/WarningTriangleIcon.tsx";
import type { ComponentProps } from "react";

export function InlineWarningIcon(props: ComponentProps<typeof WarningTriangleIcon>) {
  return <WarningTriangleIcon className="mt-0.5 h-4 w-4 shrink-0" {...props} />;
}
