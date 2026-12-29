import type { ComponentProps } from "react";

export function ComboboxOptionDescription(props: ComponentProps<"div">) {
  return (
    <div
      className="text-xs text-slate-600 dark:text-slate-400 font-normal truncate w-full"
      {...props}
    />
  );
}
