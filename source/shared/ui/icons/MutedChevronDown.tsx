import { ChevronDownIcon } from "../../icons/ChevronDownIcon.tsx";
import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function MutedChevronDown({ className, ...props }: ComponentProps<typeof ChevronDownIcon>) {
  return (
    <ChevronDownIcon
      className={joinClassNames(
        "dark:text-slate-400 text-slate-500 h-4 w-4 flex-shrink-0",
        className,
      )}
      {...props}
    />
  );
}
