import type { ComponentProps } from "react";

export function SmallSectionHeading(props: ComponentProps<"div">) {
  return (
    <div
      className="flex items-center gap-1 text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
      {...props}
    />
  );
}
