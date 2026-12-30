import { ChevronDownIcon } from "../../icons/ChevronDownIcon.tsx";
import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function MenuChevronDown({ className, ...props }: ComponentProps<typeof ChevronDownIcon>) {
  return (
    <ChevronDownIcon
      className={joinClassNames("w-[18px] h-[18px] dark:text-slate-400 text-slate-600", className)}
      {...props}
    />
  );
}
