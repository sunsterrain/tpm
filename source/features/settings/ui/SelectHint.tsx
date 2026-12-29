import type { ComponentProps } from "react";

export function SelectHint(props: ComponentProps<"div">) {
  return <div className="mt-1 text-slate-500 dark:text-slate-400 text-xs w-full" {...props} />;
}
