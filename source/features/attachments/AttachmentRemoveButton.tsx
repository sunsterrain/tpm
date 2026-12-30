import type { ComponentProps } from "react";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";

export function AttachmentRemoveButton({ className, ...props }: ComponentProps<"button">) {
  return (
    <button
      data-element-id="attachment-remove-button"
      className={joinClassNames(
        "absolute -end-2 -top-2 z-20 rounded-full border border-slate-200 bg-white p-1 text-slate-500 shadow-sm transition-opacity hover:bg-slate-100 focus-visible:opacity-100 md:opacity-0 md:group-hover/attachment:opacity-100 md:group-focus-within/attachment:opacity-100 dark:border-slate-700 dark:bg-zinc-900 dark:text-slate-400 dark:hover:bg-zinc-800",
        className,
      )}
      {...props}
    />
  );
}
