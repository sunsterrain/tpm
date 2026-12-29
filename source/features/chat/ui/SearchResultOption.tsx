import { ComboboxOption } from "@headlessui/react";
import type { ComponentProps } from "react";

export function SearchResultOption(props: ComponentProps<typeof ComboboxOption>) {
  return (
    <ComboboxOption
      className="data-[focus]:bg-slate-900/10 dark:data-[focus]:bg-white/20 hover:bg-slate-900/10 active:bg-slate-900/[15%] dark:hover:bg-white/20 dark:active:bg-white/25 text-base sm:text-sm font-normal px-2 py-2.5 text-slate-900 dark:text-white rounded-[10px] gap-2 cursor-default transition-colors"
      {...props}
    />
  );
}
