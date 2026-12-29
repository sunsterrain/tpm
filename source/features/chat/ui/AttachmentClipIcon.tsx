import { PaperclipIcon } from "../../../shared/icons/PaperclipIcon.tsx";
import type { ComponentProps } from "react";

export function AttachmentClipIcon(props: ComponentProps<typeof PaperclipIcon>) {
  return <PaperclipIcon className="w-3 h-3 flex-shrink-0" {...props} />;
}
