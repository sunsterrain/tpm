import type { ComponentProps } from "react";

export function StickyListHeader(props: ComponentProps<"p">) {
  return (
    <p
      className="pb-2 sticky top-0 bg-white dark:bg-[--main-dark-popup-color] z-10 px-2 dark:text-slate-400 text-xs text-slate-500 tracking-tight font-semibold"
      {...props}
    />
  );
}
