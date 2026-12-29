import { ChevronRightIcon } from "../../icons/ChevronRightIcon.tsx";
import type { ComponentProps } from "react";

export function AttachmentChevron(props: ComponentProps<typeof ChevronRightIcon>) {
  return (
    <ChevronRightIcon className="h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500" {...props} />
  );
}
