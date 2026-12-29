import { ChevronDownIcon } from "../../icons/ChevronDownIcon.tsx";
import type { ComponentProps } from "react";

export function MutedChevronDown(props: ComponentProps<typeof ChevronDownIcon>) {
  return (
    <ChevronDownIcon
      className="dark:text-slate-400 text-slate-500 h-4 w-4 flex-shrink-0"
      {...props}
    />
  );
}
