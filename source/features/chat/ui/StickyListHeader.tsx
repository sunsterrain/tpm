import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function StickyListHeader({ className, ...props }: ComponentProps<"p">) {
  return (
    <p
      className={joinClassNames(
        "pb-2 sticky top-0 bg-white dark:bg-[--main-dark-popup-color] z-10 px-2 dark:text-slate-400 text-xs text-slate-500 tracking-tight font-semibold",
        className,
      )}
      {...props}
    />
  );
}
