import type { ComponentProps } from "react";

export function SmallFaintSpan(props: ComponentProps<"span">) {
  return <span className="text-xs text-slate-500 dark:text-slate-300" {...props} />;
}
