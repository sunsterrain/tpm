import type { ComponentProps } from "react";

export function DividerLine(props: ComponentProps<"hr">) {
  return <hr className="flex-1 border-slate-200 dark:border-white/10" {...props} />;
}
