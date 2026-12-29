import { CloseIcon } from "../../../shared/icons/CloseIcon.tsx";
import type { ComponentProps } from "react";

export function FailedMarkIcon(props: ComponentProps<typeof CloseIcon>) {
  return <CloseIcon className="text-red-600 dark:text-red-500 h-5 w-5 shrink-0" {...props} />;
}
