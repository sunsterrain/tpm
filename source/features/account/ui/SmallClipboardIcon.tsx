import { ClipboardIcon } from "../../../shared/icons/ClipboardIcon.tsx";
import type { ComponentProps } from "react";

export function SmallClipboardIcon(props: ComponentProps<typeof ClipboardIcon>) {
  return <ClipboardIcon className="h-4 w-4 shrink-0" {...props} />;
}
