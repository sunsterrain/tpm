import { ChevronRightIcon } from "../../icons/ChevronRightIcon.tsx";
import type { ComponentProps } from "react";

export function CollapsedChevron(props: ComponentProps<typeof ChevronRightIcon>) {
  return (
    <ChevronRightIcon className="w-4 h-4 shrink-0 text-slate-500 dark:text-slate-400" {...props} />
  );
}
