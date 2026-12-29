import type { ComponentProps } from "react";

export function EmptyStateText(props: ComponentProps<"div">) {
  return <div className="text-center text-slate-500 dark:text-slate-400 py-10" {...props} />;
}
