import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function PopoverEmptyNote({ className, ...props }: ComponentProps<"p">) {
  return (
    <p
      className={joinClassNames(
        "px-2 py-6 text-center text-sm italic text-slate-500 dark:text-slate-400",
        className,
      )}
      {...props}
    />
  );
}
