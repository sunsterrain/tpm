import { CloseIcon } from "../../../shared/icons/CloseIcon.tsx";
import type { ComponentProps } from "react";

export function CompactCloseIcon(props: ComponentProps<typeof CloseIcon>) {
  return <CloseIcon className="w-4 h-4 shrink-0" {...props} />;
}
