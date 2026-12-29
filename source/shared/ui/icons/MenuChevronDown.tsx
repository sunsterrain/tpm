import { ChevronDownIcon } from "../../icons/ChevronDownIcon.tsx";
import type { ComponentProps } from "react";

export function MenuChevronDown(props: ComponentProps<typeof ChevronDownIcon>) {
  return (
    <ChevronDownIcon className="w-[18px] h-[18px] dark:text-slate-400 text-slate-600" {...props} />
  );
}
