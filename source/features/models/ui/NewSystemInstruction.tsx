import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function NewSystemInstruction({ className, ...props }: ComponentProps<"textarea">) {
  return (
    <textarea
      data-element-id="new-system-instruction"
      className={joinClassNames(
        "disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-500 border-none w-full focus:ring-2 focus:ring-blue-600 bg-slate-100 dark:bg-slate-950 rounded-xl p-2.5 text-slate-900 dark:text-white dark:placeholder:text-slate-400 placeholder:text-slate-600 text-base sm:text-sm font-normal leading-normal",
        className,
      )}
      {...props}
    />
  );
}
