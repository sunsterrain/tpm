import type { ComponentProps } from "react";

export function DividedColumn(props: ComponentProps<"div">) {
  return (
    <div className="flex flex-col divide-y divide-slate-900/5 dark:divide-white/5" {...props} />
  );
}
