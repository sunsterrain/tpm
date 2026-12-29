import type { ComponentProps } from "react";

export function HintBlock(props: ComponentProps<"div">) {
  return <div className="text-xs text-slate-600 dark:text-slate-400 my-1" {...props} />;
}
