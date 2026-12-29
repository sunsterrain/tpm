import type { ComponentProps } from "react";

export function StatLabel(props: ComponentProps<"p">) {
  return (
    <p className="text-sm text-slate-500 dark:text-slate-400 flex items-center gap-1" {...props} />
  );
}
