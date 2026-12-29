import type { ComponentProps } from "react";

export function TwoLineDescription(props: ComponentProps<"div">) {
  return (
    <div
      className="text-slate-500 dark:text-slate-400 text-xs font-normal line-clamp-2"
      {...props}
    />
  );
}
