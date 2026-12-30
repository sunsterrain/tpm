import { PaperclipIcon } from "../../../shared/icons/PaperclipIcon.tsx";
import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function AttachmentClipIcon({ className, ...props }: ComponentProps<typeof PaperclipIcon>) {
  return (
    <PaperclipIcon className={joinClassNames("w-3 h-3 flex-shrink-0", className)} {...props} />
  );
}
