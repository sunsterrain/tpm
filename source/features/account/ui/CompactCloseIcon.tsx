import { CloseIcon } from "../../../shared/icons/CloseIcon.tsx";
import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function CompactCloseIcon({ className, ...props }: ComponentProps<typeof CloseIcon>) {
  return <CloseIcon className={joinClassNames("w-4 h-4 shrink-0", className)} {...props} />;
}
