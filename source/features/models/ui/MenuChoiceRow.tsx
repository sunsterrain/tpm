import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function MenuChoiceRow({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames(
        "data-[focus]:bg-slate-900/10 dark:data-[focus]:bg-white/20 active:bg-slate-900/[15%] dark:active:bg-white/25 dark:hover:bg-white/20 hover:bg-slate-900/10 text-base sm:text-sm flex items-center justify-between gap-2 w-full rounded-[10px] font-normal px-2 py-2.5 group cursor-pointer transition-colors",
        className,
      )}
      {...props}
    />
  );
}
