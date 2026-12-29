import type { ComponentProps } from "react";

export function ComboboxOptionTitle(props: ComponentProps<"div">) {
  return (
    <div
      className="text-slate-900 dark:text-white text-base font-normal leading-normal flex-shrink-0 truncate w-fit"
      {...props}
    />
  );
}
