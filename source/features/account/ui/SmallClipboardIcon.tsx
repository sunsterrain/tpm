import { ClipboardIcon } from "../../../shared/icons/ClipboardIcon.tsx";
import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function SmallClipboardIcon({ className, ...props }: ComponentProps<typeof ClipboardIcon>) {
  return <ClipboardIcon className={joinClassNames("h-4 w-4 shrink-0", className)} {...props} />;
}
